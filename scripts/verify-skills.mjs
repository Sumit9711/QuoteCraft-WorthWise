import { readFile } from "node:fs/promises";
import { resolve, relative, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const validName = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const candidateStates = new Set(["blocked", "deferred"]);
const errors = [];

async function readJson(path, optional = false) {
  try {
    return JSON.parse(await readFile(resolve(root, path), "utf8"));
  } catch (error) {
    if (optional && error.code === "ENOENT") return null;
    throw new Error(`${path}: ${error.message}`);
  }
}

async function checkSkillFile(path, expectedName) {
  const absolutePath = resolve(root, path);
  const relativePath = relative(root, absolutePath);
  if (!relativePath || relativePath.startsWith("..") || isAbsolute(relativePath)) {
    errors.push(`Invalid repository skill path: ${path}`);
    return;
  }

  try {
    const contents = await readFile(absolutePath, "utf8");
    const frontmatter = contents.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
    const match = frontmatter?.match(/^name:[ \t]*["']?([a-z0-9-]+)["']?[ \t]*\r?$/m);
    if (match?.[1] !== expectedName) {
      errors.push(`${path}: expected the frontmatter name "${expectedName}".`);
    }
  } catch (error) {
    errors.push(`Missing or unreadable skill reference ${path} (${error.code ?? error.message}).`);
  }
}

async function main() {
  const args = process.argv.slice(2);
  if (args.some((argument) => argument !== "--require-installed")) {
    throw new Error("Usage: node scripts/verify-skills.mjs [--require-installed]");
  }

  const manifest = await readJson("docs/agents/SKILLS_MANIFEST.json");
  if (manifest.schemaVersion !== 1 || !Array.isArray(manifest.families)) {
    throw new Error("Expected a version 1 registry with a families array.");
  }
  const lock = await readJson(manifest.lockfile, true);
  if (lock && (!lock.skills || typeof lock.skills !== "object" || Array.isArray(lock.skills))) {
    throw new Error(`${manifest.lockfile}: expected a skills object.`);
  }
  const locked = new Set(Object.keys(lock?.skills ?? {}));
  const installed = new Map(Object.entries(manifest.installed ?? {}));
  const found = new Set();
  const blocked = [];
  const deferred = [];

  for (const group of manifest.families) {
    if (!candidateStates.has(group.status) || !Array.isArray(group.skills) || !group.skills.length) {
      errors.push(`Invalid group status or skill list: ${group.family}`);
      continue;
    }

    for (const name of group.skills) {
      if (!validName.test(name) || found.has(name)) {
        errors.push(`Invalid or duplicate candidate name: ${name}`);
        continue;
      }
      found.add(name);

      const installation = installed.get(name);
      if (!installation) {
        const pendingNames = group.status === "deferred" ? deferred : blocked;
        pendingNames.push(name);
        continue;
      }

      if (!installation.revision?.trim()) errors.push(`${name}: installed revision is missing.`);
      if (installation.installer === "skills-cli" && !locked.has(name)) {
        errors.push(`${name}: missing ${manifest.lockfile} entry.`);
      }
    }
  }

  for (const name of locked) {
    if (!installed.has(name)) errors.push(`${name}: locked skill needs an installed registry entry.`);
  }

  for (const [name, installation] of installed) {
    if (!found.has(name)) {
      errors.push(`${name}: installed skill is absent from the family inventory.`);
      continue;
    }

    await checkSkillFile(`${manifest.canonicalDirectory}/${name}/SKILL.md`, name);
    for (const path of installation.clientSkillFiles ?? []) {
      await checkSkillFile(path, name);
    }
  }

  console.log(`${manifest.families.length} families, ${installed.size} declared project installs, ${blocked.length} blocked candidates, ${deferred.length} deferred candidates.`);
  if (blocked.length) console.log(`Blocked candidates: ${blocked.join(", ")}`);
  if (deferred.length) console.log(`Deferred candidates: ${deferred.join(", ")}`);
  if (args.includes("--require-installed") && blocked.length) {
    errors.push("Some project skills are still marked blocked.");
  }

  for (const error of errors) console.error(error);
  if (errors.length) process.exitCode = 1;
}

try {
  await main();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
