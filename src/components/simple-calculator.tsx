"use client";
import { useState } from "react";
import Decimal from "decimal.js";
import Link from "next/link";
import { money } from "@/domain/pricing";

export function SimpleCalculator({ mode }: { mode: "labor" | "profit" }) {
  const [values, setValues] = useState({ workers: 2, hours: 3, wage: 20, burden: 20, revenue: 250, labor: 144, supplies: 12, travel: 15, overhead: 18 });
  const input = (key: keyof typeof values, label: string, suffix: string) => <label className="field" key={key}><span>{label}</span><div className="input-wrap"><input type="number" min="0" step="0.01" value={values[key]} onChange={event => setValues(current => ({ ...current, [key]: Number(event.target.value) }))} /><small>{suffix}</small></div></label>;
  const valid = Object.values(values).every(value => Number.isFinite(value) && value >= 0 && value <= 10000000) && values.burden <= 300;
  const labor = valid ? new Decimal(values.workers).mul(values.hours).mul(values.wage).mul(new Decimal(1).plus(new Decimal(values.burden).div(100))) : new Decimal(0);
  const cost = new Decimal(values.labor).plus(values.supplies).plus(values.travel).plus(values.overhead);
  const profit = new Decimal(values.revenue).minus(cost);
  const margin = values.revenue === 0 ? null : profit.div(values.revenue).mul(100).toDecimalPlaces(2).toNumber();
  return <div className="calculator-layout">
    <div className="panel"><h2>{mode === "labor" ? "Crew inputs" : "Job inputs"}</h2><div className="field-grid">
      {mode === "labor" ? <>{input("workers", "Workers", "people")}{input("hours", "Hours per worker", "hours")}{input("wage", "Hourly wage", "USD")}{input("burden", "Labor burden", "%")}</> : <>{input("revenue", "Price before tax", "USD")}{input("labor", "Labor cost", "USD")}{input("supplies", "Supplies", "USD")}{input("travel", "Travel", "USD")}{input("overhead", "Other overhead", "USD")}</>}
    </div></div>
    <aside className="panel result-panel"><p className="eyebrow">RESULT</p>{!valid ? <p role="alert" className="error">Use nonnegative values within the allowed range.</p> : mode === "labor" ? <><p className="result-label">Total labor cost</p><p className="big-number">{money(labor.toDecimalPlaces(2).toNumber())}</p><p>{values.workers} workers × {values.hours} hours × {money(values.wage)}, plus {values.burden}% burden.</p></> : <><p className="result-label">Estimated job profit</p><p className="big-number">{money(profit.toDecimalPlaces(2).toNumber())}</p><div className="result-rows"><div><span>Cost</span><strong>{money(cost.toNumber())}</strong></div><div><span>Margin</span><strong>{margin === null ? "—" : `${margin}%`}</strong></div></div></>}<Link className="text-link" href="/calculators/house-cleaning-pricing">Build a cleaning price →</Link></aside>
  </div>;
}
