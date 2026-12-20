import { pillars } from '../data/content.js';

export default function WhatWeDo() {
  return (
    <section className="section pillars-section" aria-labelledby="what-we-do-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">What we do</p>
          <h2 id="what-we-do-title">Technology that solves real business problems.</h2>
          <p className="section-lede">
            We combine business consulting, engineering and intelligent automation to deliver
            practical technology solutions.
          </p>
        </div>

        <div className="pillar-grid">
          {pillars.map(({ icon: Icon, title, text }) => (
            <article className="pillar" key={title}>
              <span className="icon-tile" aria-hidden="true"><Icon /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
