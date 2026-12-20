import { industries } from '../data/content.js';

export default function Industries() {
  return (
    <section className="section section-alt" id="industries" aria-labelledby="industries-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Industries</p>
          <h2 id="industries-title">Industries we serve.</h2>
          <p className="section-lede">
            Every industry has its own processes, regulations and pressures. These are our target
            industries and areas of focus.
          </p>
        </div>

        <div className="industry-grid">
          {industries.map(({ icon: Icon, name, text, focus }) => (
            <article className="industry-card" key={name}>
              <div className="industry-top">
                <span className="icon-tile" aria-hidden="true"><Icon /></span>
                <h3>{name}</h3>
              </div>
              <p>{text}</p>
              <p className="focus-label">Areas of focus</p>
              <ul className="tag-list">
                {focus.map(item => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <p className="fine-print">
          We present these as target industries and areas of focus — building deep delivery
          expertise where our work creates measurable value.
        </p>
      </div>
    </section>
  );
}
