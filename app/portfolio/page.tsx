import Link from "next/link";
import PortfolioBrowser from "@/components/portfolio-browser";

export default function PortfolioPage() {
  return (
    <>
      <section className="page-hero portfolio-hero page-width">
        <p className="eyebrow"><span className="pulse-dot" /> Portfolio / Selected projects</p>
        <h1>Proof of<br /><span>possibility.</span></h1>
        <p className="page-hero-copy">A few things I&apos;ve helped bring to life. Different briefs, different worlds, always made with intent.</p>
        <span className="page-hero-number" aria-hidden="true">2024—25</span>
      </section>
      <section className="portfolio-section page-width">
        <PortfolioBrowser />
      </section>
      <section className="portfolio-cta page-width">
        <div><p className="eyebrow green">More in the making</p><h2>Want to see<br /><span>what&apos;s next?</span></h2></div>
        <p>Follow the process, explore more visual experiments and catch the next thing as it happens.</p>
        <div className="portfolio-social-cta">
          <a className="button button--outline" href="https://github.com/" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a className="button button--outline" href="https://www.behance.net/" target="_blank" rel="noreferrer">Behance <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </>
  );
}
