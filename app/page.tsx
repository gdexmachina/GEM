import Image from "next/image";
import Link from "next/link";

const offerings = [
  ["01", "Web design & development", "Digital experiences with a little more edge."],
  ["02", "Logo design & branding", "Distinctive identities built to stick."],
  ["03", "Print, SEO & beyond", "The details that make a good brand work harder."],
];

export default function HomePage() {
  return (
    <>
      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-content page-width">
          <p className="eyebrow hero-kicker"><span className="pulse-dot" /> Independent creative studio </p>
          <h1>GD EX<br /><span>MACHINA</span></h1>
          <p className="hero-copy">Building bold websites and visual identities for people with a vision.</p>
          <div className="hero-actions">
            <Link className="button button--lime" href="/contact">Start a project <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" href="/portfolio">Explore selected work <span aria-hidden="true">↓</span></Link>
          </div>
          <div className="hero-aside"><span>Scroll to explore</span><span className="scroll-line" /></div>
        </div>
        <div className="hero-stamp" aria-hidden="true"><span>TURNING<br />IDEAS TO<br />REALITY</span><b>✳</b></div>
        <div className="hero-bottom page-width"><span>DESIGN / DEVELOPMENT / DIRECTION</span><span>BASED IN  PRETORIA · WORKING EVERYWHERE</span></div>
      </section>

      <section className="intro-section section-pad page-width">
        <div className="section-label"><span>01 / About GD Ex Machina</span><span className="line" /></div>
        <div className="intro-layout">
          <div className="about-visual">
            <div className="about-photo">
              <Image
                src="/images/about.png"
                alt="GD Ex Machina logo"
                fill
                sizes="(max-width: 680px) 100vw, (max-width: 900px) 45vw, 560px"
              />
            </div>
            <span className="photo-caption">THE SOLUTION TO YOUR DESIGN PROBLEMS</span>
            <span className="about-cross" aria-hidden="true">✳</span>
          </div>
          <div className="intro-copy">
            <p className="eyebrow green">Getting to know...</p>
            <h2>The studio<br /><span>behind</span><br />the work.</h2>
            <p> GD Ex Machina is a creative studio that combines technical precision with visual expression to create digital solutions that solve real problems. </p>
            <p> From distinctive brand identities and digital illustrations to fully developed websites, every project is approached with intention, precision, and attention to detail — creating work that not only looks good but is built to last. </p>
            <Link className="button button--outline" href="/services">See what I can do <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="offerings-section section-pad">
        <div className="page-width">
          <div className="section-label"><span>02 / What I Do</span><span className="line" /></div>
          <div className="offerings-heading"><h2>Some of my<br /><span>services.</span></h2><p>One creative partner with all the skills for the whole picture.</p></div>
          <div className="offerings-list">
            {offerings.map(([number, title, description]) => (
              <Link className="offering-row" href="/services" key={number}>
                <span className="offering-number">{number}</span><h3>{title}</h3><p>{description}</p><span className="offering-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta section-pad page-width">
        <div className="cta-mark" aria-hidden="true">✳</div>
        <h2>Have an idea?<br /><span>Let&apos;s make it real.</span></h2>
        <p className="cta-copy">Tell me what you&apos;re envisioning, I&apos;ll help you bring it to life.</p>
        <Link className="button button--lime" href="/contact">Tell me about it <span aria-hidden="true">↗</span></Link>
      </section>
    </>
  );
}
