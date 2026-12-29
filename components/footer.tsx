import Link from "next/link";
import SocialLinks from "@/components/social-links";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link className="wordmark" href="/">
            <span className="wordmark-mark">GD<span>×</span></span>
            <span className="wordmark-name">EX MACHINA</span>
          </Link>
          <p>Independent by nature.<br />Unmistakable by design.</p>
        </div>
        <div className="footer-links">
          <span className="eyebrow">Explore</span>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-social">
          <span className="eyebrow">Find me elsewhere</span>
          <SocialLinks compact />
          <a className="footer-email" href="mailto:hello@gdexmachina.com">hello@gdexmachina.com</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} GD Ex Machina</span>
        <span>Made with intent <span className="green">✳</span></span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
