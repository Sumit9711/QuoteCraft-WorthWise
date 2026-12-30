"use client";

import { useState } from "react";
import { calculatePricing, defaultPricingInput, money, type PricingInput, type PricingResult } from "@/domain/pricing";
import { useRouter } from "next/navigation";

const fields: { key: keyof PricingInput; label: string; step?: string; suffix?: string }[] = [
  { key: "propertySqFt", label: "Property size", suffix: "sq ft" },
  { key: "bedrooms", label: "Bedrooms" },
  { key: "bathrooms", label: "Bathrooms" },
  { key: "workers", label: "Workers" },
  { key: "hoursPerWorker", label: "Hours per worker", step: "0.25" },
  { key: "hourlyWage", label: "Hourly wage", step: "0.01", suffix: "USD" },
  { key: "laborBurdenPercent", label: "Labor burden", step: "0.1", suffix: "%" },
  { key: "supplies", label: "Supplies", step: "0.01", suffix: "USD" },
  { key: "travel", label: "Travel", step: "0.01", suffix: "USD" },
  { key: "equipment", label: "Equipment", step: "0.01", suffix: "USD" },
  { key: "overhead", label: "Overhead", step: "0.01", suffix: "USD" },
  { key: "extrasCost", label: "Extra service costs", step: "0.01", suffix: "USD" },
  { key: "targetMarginPercent", label: "Target profit margin", step: "0.1", suffix: "%" },
  { key: "minimumCharge", label: "Minimum charge", step: "0.01", suffix: "USD" },
  { key: "discountPercent", label: "Discount", step: "0.1", suffix: "%" },
  { key: "taxPercent", label: "Optional tax", step: "0.1", suffix: "%" }
];

export function CleaningCalculator() {
  const [input, setInput] = useState(defaultPricingInput);
  const [advanced, setAdvanced] = useState(true);
  const router = useRouter();
  let result: PricingResult | undefined;
  let error = "";
  try { result = calculatePricing(input); } catch (caught) { error = caught instanceof Error ? caught.message : "Check your inputs."; }
  const update = (key: keyof PricingInput, value: number | string) => setInput(current => ({ ...current, [key]: value }));
  const quote = () => {
    if (!result) return;
    sessionStorage.setItem("quotecraft.draft", JSON.stringify({
      description: `${input.cleaningType === "standard" ? "Standard" : input.cleaningType === "deep" ? "Deep" : "Move-out"} house cleaning — ${input.bedrooms} bedrooms, ${input.bathrooms} bathrooms`,
      unitPrice: result.subtotal, discountPercent: input.discountPercent, taxPercent: input.taxPercent
    }));
    router.push("/quote-generator");
  };
  return <div className="calculator-layout">
    <div className="panel calculator-form">
      <div className="panel-heading"><h2>Job details</h2><button className="quiet-button" type="button" onClick={() => setInput(defaultPricingInput)}>Reset</button></div>
      <p className="hint">The example numbers are editable. Set hours and costs for your own job.</p>
      <div className="field-grid">
        {fields.slice(0, 3).map(field => <label className="field" key={field.key}><span>{field.label}</span><div className="input-wrap"><input type="number" min="0" step={field.step || "1"} value={input[field.key] as number} onChange={event => update(field.key, Number(event.target.value))} />{field.suffix && <small>{field.suffix}</small>}</div></label>)}
        <label className="field"><span>Cleaning type</span><select value={input.cleaningType} onChange={event => update("cleaningType", event.target.value)}><option value="standard">Standard clean</option><option value="deep">Deep clean</option><option value="move-out">Move-out clean</option></select></label>
        <label className="field"><span>Condition</span><select value={input.condition} onChange={event => update("condition", event.target.value)}><option value="standard">Standard</option><option value="heavy">Heavy work</option></select></label>
        <label className="field"><span>Frequency</span><select value={input.frequency} onChange={event => update("frequency", event.target.value)}><option value="one-time">One-time</option><option value="weekly">Weekly</option><option value="biweekly">Every two weeks</option></select></label>
      </div>
      <div className="section-heading"><h3>Labor and costs</h3><button type="button" className="quiet-button" aria-expanded={advanced} onClick={() => setAdvanced(!advanced)}>{advanced ? "Hide advanced" : "Show advanced"}</button></div>
      <div className="field-grid">
        {fields.slice(3).filter(field => advanced || ["workers", "hoursPerWorker", "hourlyWage", "supplies", "targetMarginPercent"].includes(field.key)).map(field => <label className="field" key={field.key}><span>{field.label}</span><div className="input-wrap"><input type="number" min="0" step={field.step || "1"} value={input[field.key] as number} onChange={event => update(field.key, Number(event.target.value))} />{field.suffix && <small>{field.suffix}</small>}</div></label>)}
      </div>
      {!advanced && <p className="hint">Additional cost and pricing settings are hidden. Show advanced to review them.</p>}
    </div>
    <aside className="panel result-panel" aria-label="Pricing result">
      <p className="eyebrow">YOUR ESTIMATE</p>
      {error ? <p role="alert" className="error">{error}</p> : result && <>
        <p className="result-label">Suggested price before discount and tax</p>
        <p className="big-number" aria-live="polite">{money(result.subtotal)}</p>
        <div className="result-rows">
          <div><span>Labor cost</span><strong>{money(result.labor)}</strong></div>
          <div><span>Total job cost</span><strong>{money(result.costs)}</strong></div>
          <div><span>Discount</span><strong>−{money(result.discount)}</strong></div>
          <div><span>Profit after discount</span><strong>{money(result.profit)}</strong></div>
          <div><span>Actual margin</span><strong>{result.marginPercent === null ? "—" : `${result.marginPercent}%`}</strong></div>
          <div><span>Tax entered</span><strong>{money(result.tax)}</strong></div>
          <div className="total"><span>Customer total</span><strong>{money(result.total)}</strong></div>
        </div>
        {(result.belowTarget || result.belowMinimum) && <p role="status" className="warning">{result.belowTarget ? "This discount puts the job below your target margin. " : ""}{result.belowMinimum ? "The price after discount falls below your minimum charge." : ""}</p>}
        <button className="button full-width" type="button" onClick={quote}>Create customer quote <span aria-hidden="true">↗</span></button>
        <p className="fine-print">The quote contains customer pricing and scope. Your cost breakdown stays here.</p>
      </>}
    </aside>
  </div>;
}
