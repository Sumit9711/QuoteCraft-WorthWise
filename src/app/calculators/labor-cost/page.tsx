import { SimpleCalculator } from "@/components/simple-calculator";
export const metadata = { title: "Cleaning labor cost calculator", description: "Estimate your full crew labor cost from wages, hours and labor burden." };
export default function Page() { return <div className="container page-section"><p className="eyebrow">LABOR COST CALCULATOR</p><h1>Know what the crew really costs.</h1><p className="intro">Enter a wage, team size and hours per worker. Labor burden represents costs you choose to include beyond wages.</p><SimpleCalculator mode="labor" /></div>; }
