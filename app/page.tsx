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
          <p className="eyebrow hero-kicker"><span className="pulse-dot" /> Independent creative studio · Available for projects</p>
          <h1>Digital worlds.<br /><span>Real impact.</span></h1>
          <p className="hero-copy">I build bold websites and visual identities for people with something to say. Strategy-led, detail-obsessed, never off the shelf.</p>
          <div className="hero-actions">
            <Link className="button button--lime" href="/contact">Start a project <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" href="/portfolio">Explore selected work <span aria-hidden="true">↓</span></Link>
          </div>
          <div className="hero-aside"><span>Scroll to explore</span><span className="scroll-line" /></div>
        </div>
        <div className="hero-stamp" aria-hidden="true"><span>DESIGN<br />WITHOUT<br />DEFAULTS</span><b>✳</b></div>
        <div className="hero-bottom page-width"><span>DESIGN / DEVELOPMENT / DIRECTION</span><span>BASED ANYWHERE · WORKING EVERYWHERE</span></div>
      </section>

      <section className="intro-section section-pad page-width">
        <div className="section-label"><span>01 / A little about me</span><span className="line" /></div>
        <div className="intro-layout">
          <div className="about-visual">
            <div className="about-photo" role="img" aria-label="Creative working space with a desktop computer and design materials" />
            <span className="photo-caption">IDEAS INTO INTERFACES — 2025</span>
            <span className="about-cross" aria-hidden="true">✳</span>
          </div>
          <div className="intro-copy">
            <p className="eyebrow green">Good design should do more than look good.</p>
            <h2>Built for the<br /><span>next version</span><br />of you.</h2>
            <p>I&apos;m the independent creative behind GD Ex Machina: a web developer and graphic designer helping ambitious people turn a good idea into a brand people remember.</p>
            <p>From first sketch to final pixel, I bring thoughtful strategy and a little bit of beautiful weirdness to every project.</p>
            <Link className="button button--outline" href="/services">See what I can do <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="offerings-section section-pad">
        <div className="page-width">
          <div className="section-label"><span>02 / What I make</span><span className="line" /></div>
          <div className="offerings-heading"><h2>Small studio.<br /><span>Big-picture thinking.</span></h2><p>One creative partner, the right skills for the whole picture.</p></div>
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
        <p className="eyebrow green">03 / Your next move</p>
        <h2>Got a good one?<br /><span>Let&apos;s make it real.</span></h2>
        <p className="cta-copy">Tell me what you&apos;re building. We&apos;ll make something worth looking at.</p>
        <Link className="button button--lime" href="/contact">Tell me about it <span aria-hidden="true">↗</span></Link>
      </section>
    </>
  );
}
