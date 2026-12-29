import Link from "next/link";

const services = [
  { number: "01", name: "Web design / Development", tag: "Make the internet your place.", description: "From first wireframe to launch day, I create fast, responsive websites with thoughtful UX and a visual point of view. Built around your goals, your audience and your next big move.", deliverables: ["Custom design & build", "Responsive, mobile-first layouts", "E-commerce & CMS builds", "Launch support"] },
  { number: "02", name: "Logo design and branding", tag: "Be the one they remember.", description: "A distinct identity is more than a logo. Together we build a visual language that feels like you, speaks to your people and stays consistent wherever your brand shows up.", deliverables: ["Logo suite & variations", "Colour and type system", "Brand guidelines", "Social-ready assets"] },
  { number: "03", name: "Poster and print design", tag: "Make it tangible.", description: "Campaigns, posters, packaging and print collateral that earn a second look. Made with intention on screen and prepared carefully for production.", deliverables: ["Posters & campaign assets", "Editorial & promotional print", "Print-ready artwork", "Art direction"] },
  { number: "04", name: "SEO Optimisation", tag: "Get found by the right people.", description: "A solid technical and on-page SEO foundation helps your site reach the humans already looking for what you do.", deliverables: ["Technical SEO review", "On-page optimisation", "Search-friendly structure", "Performance recommendations"] },
  { number: "05", name: "Web maintenance", tag: "Keep the good thing going.", description: "Your website should keep working long after launch. I can help keep it secure, current and running smoothly as your business grows.", deliverables: ["Updates & backups", "Security checks", "Content changes", "Ongoing support"] },
  { number: "06", name: "Google Business Profile setup", tag: "Show up where local happens.", description: "Get your business set up and looking its best on Google, so nearby customers can find the essentials and take the next step.", deliverables: ["Profile setup & verification guidance", "Business details & categories", "Image and service setup", "Local visibility basics"] },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero page-width">
        <p className="eyebrow"><span className="pulse-dot" /> Services / 06 ways to move forward</p>
        <h1>Good ideas,<br /><span>made real.</span></h1>
        <p className="page-hero-copy">The right mix of design, development and digital know-how to take your next thing from “what if?” to “what&apos;s next?”</p>
        <span className="page-hero-number" aria-hidden="true">01—06</span>
      </section>
      <section className="services-list page-width">
        {services.map((service) => (
          <article className="service-item" key={service.number}>
            <span className="service-number">{service.number}</span>
            <div className="service-main">
              <p className="eyebrow green">{service.tag}</p>
              <h2>{service.name}</h2>
              <p>{service.description}</p>
            </div>
            <ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
            <Link aria-label={`Ask about ${service.name}`} className="service-link" href="/contact">↗</Link>
          </article>
        ))}
      </section>
      <section className="service-cta page-width">
        <div><p className="eyebrow green">Let&apos;s find your fit</p><h2>Not sure where<br />to start? <span>That&apos;s okay.</span></h2></div>
        <div><p>Tell me the big picture. I&apos;ll help you work out what you need, what you don&apos;t and where to go from here.</p><Link className="button button--lime" href="/contact">Talk through your idea <span aria-hidden="true">↗</span></Link></div>
      </section>
    </>
  );
}
