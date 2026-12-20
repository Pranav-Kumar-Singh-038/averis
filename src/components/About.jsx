import { LuGlobe, LuArrowRight } from 'react-icons/lu';
import { principles } from '../data/content.js';

export default function About() {
  return (
    <section className="section section-alt" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">About us</p>
          <h2 id="about-title">An emerging technology and consulting company.</h2>
          <p className="section-lede">
            Averis helps organisations solve complex business challenges through intelligent
            technology — bringing together business understanding, technology expertise and an
            outcome-driven approach.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-narrative">
            <p>
              We deliver solutions across <strong>enterprise AI</strong>,{' '}
              <strong>business process automation</strong>, <strong>software engineering</strong>{' '}
              and <strong>digital transformation</strong>.
            </p>
            <p>
              Our approach is simple: understand how your business actually runs, engineer the
              right solution for the problem in front of you, and focus every engagement on
              measurable outcomes.
            </p>

            <aside className="vision-card">
              <span className="icon-tile" aria-hidden="true"><LuGlobe /></span>
              <div>
                <p className="eyebrow">Our vision</p>
                <p className="vision-text">
                  To become a trusted technology partner for businesses in India and across
                  international markets.
                </p>
              </div>
            </aside>

            <a href="#services" className="text-link">
              Explore what we do <LuArrowRight aria-hidden="true" />
            </a>
          </div>

          <div className="principles">
            <p className="principles-label">Our approach is built around three principles</p>
            {principles.map(({ number, icon: Icon, title, text }) => (
              <article className="principle" key={number}>
                <div className="principle-top">
                  <span className="icon-tile" aria-hidden="true"><Icon /></span>
                  <span className="principle-number">{number}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
