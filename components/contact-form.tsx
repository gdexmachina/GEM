"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = `Project enquiry from ${data.get("name")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Service: ${data.get("service")}`,
      "",
      String(data.get("message")),
    ].join("\n");
    window.location.href = `mailto:gdexmachina@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Your name<input name="name" placeholder="How should I call you?" required /></label>
        <label>Email address<input name="email" type="email" placeholder="you@somewhere.com" required /></label>
      </div>
      <label>What can I help with?
        <select name="service" defaultValue="" required>
          <option value="" disabled>Select a service</option>
          <option>Web design / development</option>
          <option>Logo design & branding</option>
          <option>Poster & print design</option>
          <option>SEO optimisation</option>
          <option>Web maintenance</option>
          <option>Google Business Profile setup</option>
          <option>Something else</option>
        </select>
      </label>
      <label>Tell me a little about it<textarea name="message" rows={5} placeholder="The big idea, the small details, the deadline..." required /></label>
      <button className="button button--lime form-submit" type="submit">Send your brief <span aria-hidden="true">↗</span></button>
      {sent && <p className="form-success" role="status">Your email app should open with your project details ready to send. If it doesn&apos;t, email gdexmachina@gmail.com directly.</p>}
      <p className="form-note">This form opens your email app to send your message directly.</p>
    </form>
  );
}
