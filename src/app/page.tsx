import Link from "next/link";

export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <p className="eyebrow">FOR RESIDENTIAL CLEANING BUSINESSES</p>
        <h1>Know your costs.<br /><em>Own your price.</em></h1>
        <p className="hero-copy">Build a cleaning price around your real labour and expenses. See your profit clearly, then turn the result into a quote your customer can use.</p>
        <div className="actions"><Link className="button" href="/calculators/house-cleaning-pricing">Calculate a price <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/calculators">Explore calculators →</Link></div>
        <p className="fine-print">Free to use. No account needed to calculate or print a quote.</p>
      </section>
      <section className="feature-strip" aria-label="How it works">
        <div><span className="step">01</span><h2>Enter the job</h2><p>Set the crew, hours and expenses. Adjust every assumption.</p></div>
        <div><span className="step">02</span><h2>Protect your margin</h2><p>See your target price, actual profit and the impact of a discount.</p></div>
        <div><span className="step">03</span><h2>Send the estimate</h2><p>Create a customer-ready quote with your own scope and terms.</p></div>
      </section>
    </div>
  );
}
