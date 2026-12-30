import type { Metadata } from "next";
import { CleaningCalculator } from "@/components/cleaning-calculator";
export const metadata: Metadata = {
  title: "House cleaning pricing calculator",
  description: "Estimate a house cleaning price from labor, supplies, travel, overhead and your desired profit margin."
};
export default function Page() {
  return <div className="container page-section">
    <p className="eyebrow">HOUSE CLEANING PRICING CALCULATOR</p>
    <h1>Price the job. See the profit.</h1>
    <p className="intro">Use your own costs and margin target to find a starting price. Property details help describe the work. Estimate crew hours from your own experience.</p>
    <CleaningCalculator />
    <section className="editorial"><h2>How the price is calculated</h2><p>Labor cost equals workers × hours per worker × hourly wage including your entered labor burden. Add supplies, travel, equipment, overhead and extra service costs. Divide that total cost by one minus your target margin. The minimum charge sets a floor before any discount.</p><p>For example, $100 in costs at a 20% target margin produces a $125 price before discounts or tax. That leaves $25 profit. A 20% margin equals a 25% markup in this example. Tax is added after a discount and is excluded from profit.</p><p>This estimate uses your inputs and makes no claim about local market rates or tax rules.</p></section>
  </div>;
}
