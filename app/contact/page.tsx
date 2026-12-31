import ContactForm from "@/components/contact-form";
import SocialLinks from "@/components/social-links";

export default function ContactPage() {
  return (
    <>
      <section className="page-hero contact-hero page-width">
        <p className="eyebrow"><span className="pulse-dot" /> Contact / Open for good ideas</p>
        <h1>Let&apos;s start<br /><span>something.</span></h1>
        <p className="page-hero-copy">Have a project in mind? Fill in the form or reach out directly — I respond within 24 hours.</p>
        <span className="page-hero-number" aria-hidden="true">SAY HELLO</span>
      </section>
      <section className="contact-layout page-width">
        <aside className="contact-info">
          <div className="contact-detail"><span className="eyebrow">Email</span><a href="mailto:gdexmachina@gmail.com">gdexmachina@gmail.com</a></div>
          <div className="contact-detail"><span className="eyebrow">Phone</span><a href="tel:+27743450258">+27 74 345 0258</a></div>
          <div className="contact-detail"><span className="eyebrow">Based In</span><p>Pretoria</p></div>
          <div className="contact-detail"><span className="eyebrow">Elsewhere online</span><SocialLinks /></div>
          <div className="contact-note"><span className="pulse-dot" />I Typically respond within 24 hours.</div>
        </aside>
        <div className="contact-form-wrap">
          <p className="eyebrow green">A few details to get us going</p>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
