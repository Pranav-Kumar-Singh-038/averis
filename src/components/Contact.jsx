import { LuMail, LuPhone, LuMapPin, LuCheck } from 'react-icons/lu';
import { contact } from '../data/content.js';

const steps = [
  'A short conversation about your operations, challenges and objectives.',
  'A practical view of where AI, automation or engineering can help.',
  'Clear next steps — with no obligation.',
];

export default function Contact() {
  return (
    <section className="section section-alt contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-copy">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Let&apos;s Build Something Better.</h2>
            <p className="section-lede">
              Tell us about your business challenge. Our team will get in touch to explore how
              technology can help.
            </p>
            <ul className="contact-steps">
              {steps.map(step => (
                <li key={step}><LuCheck aria-hidden="true" /><span>{step}</span></li>
              ))}
            </ul>
          </div>

          <div className="contact-card">
            <p className="contact-card-title">Get in touch</p>

            <a className="contact-row" href={`mailto:${contact.email}`}>
              <span className="icon-tile" aria-hidden="true"><LuMail /></span>
              <span className="contact-row-text">
                <span className="contact-label">Email</span>
                <span className="contact-value">{contact.email}</span>
              </span>
            </a>

            <a className="contact-row" href={`tel:${contact.phoneHref}`}>
              <span className="icon-tile" aria-hidden="true"><LuPhone /></span>
              <span className="contact-row-text">
                <span className="contact-label">Phone</span>
                <span className="contact-value">{contact.phone}</span>
              </span>
            </a>

            <div className="contact-row">
              <span className="icon-tile" aria-hidden="true"><LuMapPin /></span>
              <div className="contact-row-text">
                <span className="contact-label">Location</span>
                <span className="contact-value">{contact.location}</span>
                <span className="contact-sub">{contact.coverage}</span>
              </div>
            </div>

            <p className="placeholder-note">
              Placeholder contact details — update email, phone and location in{' '}
              <code>src/data/content.js</code>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
