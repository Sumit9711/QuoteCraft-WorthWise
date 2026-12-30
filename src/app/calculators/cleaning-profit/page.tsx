import { SimpleCalculator } from "@/components/simple-calculator";
export const metadata = { title: "Cleaning business profit calculator", description: "Check job profit and margin after your cleaning business expenses." };
export default function Page() { return <div className="container page-section"><p className="eyebrow">PROFIT CALCULATOR</p><h1>See what a job leaves behind.</h1><p className="intro">Compare your pre-tax customer price with the costs of doing the work. Use your own numbers for each job.</p><SimpleCalculator mode="profit" /></div>; }
