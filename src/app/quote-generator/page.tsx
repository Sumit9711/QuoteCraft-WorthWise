import { QuoteBuilder } from "@/components/quote-builder";
export const metadata = { title: "Free quote generator", robots: { index: true, follow: true } };
export default function Page() {
  return <div className="container page-section"><p className="eyebrow">QUOTE GENERATOR</p><h1>Make the price ready to send.</h1><p className="intro">Add the customer, scope and terms. Use your browser’s Print or Save as PDF option for a customer copy.</p><QuoteBuilder /></div>;
}
