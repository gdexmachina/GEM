import ContactForm from "@/components/contact-form";
import SocialLinks from "@/components/social-links";

export default function ContactPage() {
  return (
    <>
      <section className="page-hero contact-hero page-width">
        <p className="eyebrow"><span className="pulse-dot" /> Contact / Open for good ideas</p>
        <h1>Let&apos;s start<br /><span>something.</span></h1>
        <p className="page-hero-copy">Big brief, tiny question or just a “hey”—my inbox is open. Tell me what you&apos;re thinking.</p>
        <span className="page-hero-number" aria-hidden="true">SAY HELLO</span>
      </section>
      <section className="contact-layout page-width">
        <aside className="contact-info">
          <div className="contact-detail"><span className="eyebrow">Email</span><a href="mailto:hello@gdexmachina.com">hello@gdexmachina.com</a></div>
          <div className="contact-detail"><span className="eyebrow">Based</span><p>Independent studio<br />Working everywhere</p></div>
          <div className="contact-detail"><span className="eyebrow">Elsewhere online</span><SocialLinks /></div>
          <div className="contact-note"><span className="pulse-dot" /> Typically responds within 2 business days.</div>
        </aside>
        <div className="contact-form-wrap">
          <p className="eyebrow green">A few details to get us going</p>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
