import { nav, services } from '../data/content.js';
import BrandMark from './BrandMark.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#top" aria-label="Averis — back to top">
            <BrandMark />
            <span>AVERIS</span>
          </a>
          <p className="footer-tagline">Technology. Intelligence. Business Transformation.</p>
          <p className="footer-note">
            An emerging technology and consulting company helping organisations solve complex
            business challenges through intelligent technology.
          </p>
        </div>

        <nav className="footer-col" aria-label="Explore">
          <p className="footer-heading">Explore</p>
          {nav.map(item => (
            <a key={item.id} href={`#${item.id}`}>{item.label}</a>
          ))}
        </nav>

        <div className="footer-col">
          <p className="footer-heading">Services</p>
          {services.map(s => (
            <a key={s.id} href={`#${s.id}`}>{s.title}</a>
          ))}
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Averis. All rights reserved.</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
