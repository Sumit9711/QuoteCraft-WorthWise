import { expect, test } from "@playwright/test";

test("turns a cleaning price into a printable customer quote", async ({ page }) => {
  const browserErrors: string[] = [];
  page.on("console", message => {
    if (message.type() === "error") browserErrors.push(`console: ${message.text()}`);
  });
  page.on("pageerror", error => browserErrors.push(`page: ${error.message}`));
  page.on("requestfailed", request => browserErrors.push(`request: ${request.method()} ${request.url()} — ${request.failure()?.errorText}`));
  page.on("response", response => {
    if (response.status() >= 400) browserErrors.push(`HTTP ${response.status()}: ${response.url()}`);
  });
  try {
    await page.goto("/calculators/house-cleaning-pricing");
    await expect(page.getByText("Suggested price before discount and tax")).toBeVisible();
    const price = page.locator(".big-number");
    const initialPrice = await price.textContent();
    await page.getByLabel("Hours per worker").fill("4");
    await expect(price).not.toHaveText(initialPrice!);

    await page.getByRole("button", { name: /create customer quote/i }).click();
    await expect(page).toHaveURL(/\/quote-generator$/);
    const draft = await page.evaluate(() => JSON.parse(sessionStorage.getItem("quotecraft.draft") || "null"));
    expect(draft).toMatchObject({
      description: "Standard house cleaning — 3 bedrooms, 2 bathrooms",
      discountPercent: 0,
      taxPercent: 0
    });
    expect(draft.unitPrice).toBeGreaterThan(0);

    const preview = page.getByRole("article", { name: "Customer quote preview" });
    await expect(preview).toContainText(draft.description);
    await expect(page.getByLabel("Unit price (USD)")).toHaveValue(String(draft.unitPrice));
    for (const privateLabel of ["Labor cost", "Total job cost", "Profit after discount", "Actual margin"]) {
      await expect(preview).not.toContainText(privateLabel);
    }
    await page.getByLabel("Your business name").fill("Example Cleaning Co.");
    await page.getByLabel("Customer name").fill("Sample Customer");
    await expect(preview).toContainText("Sample Customer");

    await page.evaluate(() => {
      window.print = () => sessionStorage.setItem("quotecraft.printInvoked", "yes");
    });
    await page.getByRole("button", { name: /print or save as pdf/i }).click();
    expect(await page.evaluate(() => sessionStorage.getItem("quotecraft.printInvoked"))).toBe("yes");
    await page.emulateMedia({ media: "print" });
    await expect(page.locator(".quote-form")).toBeHidden();
    await expect(preview).toBeVisible();
    const pdf = await page.pdf({ printBackground: true });
    expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
    expect(browserErrors).toEqual([]);
  } finally {
    await test.info().attach("browser-errors", { body: browserErrors.join("\n") || "none", contentType: "text/plain" });
    if (browserErrors.length) console.log(`Browser diagnostics:\n${browserErrors.join("\n")}`);
  }
});
