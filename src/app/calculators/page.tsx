import Link from "next/link";
export const metadata = { title: "Free business calculators" };
export default function Calculators() {
  const tools = [
    ["House cleaning pricing", "Turn job costs and a margin target into a quote price.", "/calculators/house-cleaning-pricing"],
    ["Cleaning business profit", "Check what remains after the job is done.", "/calculators/cleaning-profit"],
    ["Labor cost", "Find the full cost of every crew hour.", "/calculators/labor-cost"]
  ];
  return <div className="container page-section"><p className="eyebrow">FREE TOOLS</p><h1>Find the numbers behind your next job.</h1><div className="tool-list">{tools.map(([name, summary, href]) => <Link key={href} href={href} className="tool-card"><h2>{name}</h2><p>{summary}</p><span>Open calculator ↗</span></Link>)}</div></div>;
}
