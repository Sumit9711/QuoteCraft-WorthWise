"use client";
import { useState, useSyncExternalStore } from "react";
import Decimal from "decimal.js";
import { money } from "@/domain/pricing";

type QuoteData = {
  business: string; customer: string; description: string; unitPrice: number;
  quantity: number; discountPercent: number; taxPercent: number; expires: string; notes: string;
};
const initial: QuoteData = {
  business: "", customer: "", description: "House cleaning service", unitPrice: 200,
  quantity: 1, discountPercent: 0, taxPercent: 0, expires: "", notes: ""
};
let cachedDraftText: string | null = null;
let cachedDraft: Partial<QuoteData> = {};

function getDraft() {
  const stored = sessionStorage.getItem("quotecraft.draft");
  if (stored !== cachedDraftText) {
    cachedDraftText = stored;
    try {
      const parsed = stored ? JSON.parse(stored) as Partial<QuoteData> : {};
      cachedDraft = {
        description: typeof parsed.description === "string" ? parsed.description : initial.description,
        unitPrice: typeof parsed.unitPrice === "number" ? parsed.unitPrice : initial.unitPrice,
        discountPercent: typeof parsed.discountPercent === "number" ? parsed.discountPercent : initial.discountPercent,
        taxPercent: typeof parsed.taxPercent === "number" ? parsed.taxPercent : initial.taxPercent
      };
    } catch {
      cachedDraft = {};
    }
  }
  return cachedDraft;
}

function subscribe() {
  return () => {};
}

function getServerDraft() {
  return initial;
}

export function QuoteBuilder() {
  const draft = useSyncExternalStore(subscribe, getDraft, getServerDraft);
  const [changes, setChanges] = useState<Partial<QuoteData>>({});
  const data = { ...initial, ...draft, ...changes };
  const update = (key: keyof QuoteData, value: string | number) => setChanges(current => ({ ...current, [key]: value }));
  const valid = Number.isFinite(data.unitPrice) && data.unitPrice >= 0 && data.unitPrice <= 10000000 && Number.isFinite(data.quantity) && data.quantity > 0 && data.quantity <= 10000 && Number.isFinite(data.discountPercent) && data.discountPercent >= 0 && data.discountPercent <= 100 && Number.isFinite(data.taxPercent) && data.taxPercent >= 0 && data.taxPercent <= 100;
  const subtotal = valid ? new Decimal(data.unitPrice).mul(data.quantity).toDecimalPlaces(2, Decimal.ROUND_HALF_UP) : new Decimal(0);
  const discount = subtotal.mul(valid ? data.discountPercent : 0).div(100).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
  const net = subtotal.minus(discount);
  const tax = net.mul(valid ? data.taxPercent : 0).div(100).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
  return <div className="quote-layout">
    <div className="panel quote-form">
      <h2>Quote details</h2>
      <div className="field-grid">
        <label className="field"><span>Your business name</span><input maxLength={100} value={data.business} onChange={event => update("business", event.target.value)} /></label>
        <label className="field"><span>Customer name</span><input maxLength={100} value={data.customer} onChange={event => update("customer", event.target.value)} /></label>
        <label className="field wide"><span>Service description</span><textarea maxLength={500} rows={3} value={data.description} onChange={event => update("description", event.target.value)} /></label>
        <label className="field"><span>Quantity</span><input type="number" min="0.01" step="0.01" value={data.quantity} onChange={event => update("quantity", Number(event.target.value))} /></label>
        <label className="field"><span>Unit price (USD)</span><input type="number" min="0" step="0.01" value={data.unitPrice} onChange={event => update("unitPrice", Number(event.target.value))} /></label>
        <label className="field"><span>Discount (%)</span><input type="number" min="0" max="100" step="0.1" value={data.discountPercent} onChange={event => update("discountPercent", Number(event.target.value))} /></label>
        <label className="field"><span>Tax (%)</span><input type="number" min="0" max="100" step="0.1" value={data.taxPercent} onChange={event => update("taxPercent", Number(event.target.value))} /></label>
        <label className="field"><span>Valid until</span><input type="date" value={data.expires} onChange={event => update("expires", event.target.value)} /></label>
        <label className="field wide"><span>Notes and terms</span><textarea maxLength={1000} rows={4} value={data.notes} onChange={event => update("notes", event.target.value)} /></label>
      </div>
      {!valid && <p role="alert" className="error">Enter a valid quantity, price, discount and tax before printing.</p>}
      <button className="button" type="button" disabled={!valid} onClick={() => window.print()}>Print or save as PDF ↗</button>
      <p className="fine-print">This draft stays in your browser session. Download or print it before leaving the page.</p>
    </div>
    <article className="quote-preview" aria-label="Customer quote preview">
      <div className="quote-top"><strong>{data.business || "Your business"}</strong><span>ESTIMATE</span></div>
      <div className="quote-recipient"><span>PREPARED FOR</span><h2>{data.customer || "Customer name"}</h2>{data.expires && <p>Valid until {data.expires}</p>}</div>
      <div className="quote-line"><div><strong>{data.description || "Service description"}</strong><small>Quantity {data.quantity} × {money(data.unitPrice)}</small></div><strong>{money(subtotal.toNumber())}</strong></div>
      <div className="quote-totals"><div><span>Subtotal</span><strong>{money(subtotal.toNumber())}</strong></div><div><span>Discount</span><strong>−{money(discount.toNumber())}</strong></div><div><span>Tax</span><strong>{money(tax.toNumber())}</strong></div><div className="grand-total"><span>Total</span><strong>{money(net.plus(tax).toNumber())}</strong></div></div>
      {data.notes && <div className="quote-notes"><h3>Notes and terms</h3><p>{data.notes}</p></div>}
      <p className="quote-footer">Thank you for considering {data.business || "our business"}.</p>
    </article>
  </div>;
}
