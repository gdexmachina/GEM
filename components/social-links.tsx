const socialLinks = [
  { name: "Instagram", href: "https://www.instagram.com/gdexmachina/" },
  { name: "TikTok", href: "https://www.tiktok.com/@gdexmachina" },
  { name: "Behance", href: "https://www.behance.net/gdexmachina" },
  { name: "GitHub", href: "https://github.com/gdexmachina" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/georgina-msiza-4a96a4295" },
];

function SocialIcon({ name }: { name: string }) {
  if (name === "Instagram") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="icon-fill" cx="17.5" cy="6.5" r="1" /></svg>;
  }
  if (name === "TikTok") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="icon-fill" d="M19.6 6.4a5.8 5.8 0 0 1-3.6-1.3v8.2a5.2 5.2 0 1 1-5.2-5.2c.4 0 .8 0 1.2.1v3.2a2 2 0 1 0-1.2 3.7 2 2 0 0 0 2-2V2.5H16c.3 2 1.5 3.5 3.6 3.8v.1z" /></svg>;
  }
  if (name === "Behance") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="icon-fill" d="M3 5h8.2c3.2 0 5 1.5 5 4 0 1.5-.8 2.7-2.1 3.3 1.9.5 3 1.9 3 3.8 0 2.8-2.2 4.5-5.5 4.5H3V5zm4 3v3h3.6c1 0 1.6-.5 1.6-1.5S11.6 8 10.6 8H7zm0 6v3.5h4c1.2 0 1.8-.6 1.8-1.8s-.7-1.7-1.9-1.7H7zm9.5-9h5v2h-5V5zm-.5 11.1c.1 1.3.8 2 2 2 .8 0 1.4-.3 1.7-.9h3.1c-.6 2.2-2.4 3.5-5 3.5-3.3 0-5.2-2-5.2-5.3s2-5.5 5.2-5.5 5.2 2.2 5.2 5.7v.5h-7zm4-2.1c-.2-1.1-.8-1.7-2-1.7-1.1 0-1.8.6-2 1.7h4z" /></svg>;
  }
  if (name === "GitHub") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="icon-fill" d="M12 .9a11.2 11.2 0 0 0-3.5 21.8c.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.5 2.2 3.9 1.6.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.3.8 1 .8 2v3c0 .3.2.6.8.5A11.2 11.2 0 0 0 12 .9z" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="icon-fill" d="M5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM3.3 9h3.4v12H3.3V9zm5.5 0H12v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.2 2.3 4.2 5.2V21h-3.4v-6.3c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V21H8.8V9z" /></svg>;
}

export default function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`social-links${compact ? " social-links--compact" : ""}`}>
      {socialLinks.map((social) => (
        <a
          href={social.href}
          key={social.name}
          aria-label={social.name}
          target="_blank"
          rel="noreferrer"
        >
          <SocialIcon name={social.name} />
          {!compact && <span className="social-name">{social.name}</span>}
        </a>
      ))}
    </div>
  );
}
