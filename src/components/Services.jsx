import { LuCheck, LuArrowRight } from 'react-icons/lu';
import { services } from '../data/content.js';

const spans = ['span-7', 'span-5', 'span-5', 'span-7', 'span-12'];

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Services</p>
          <h2 id="services-title">What you can hire us to do.</h2>
          <p className="section-lede">
            Five service categories — from enterprise AI and finance automation to custom software
            and technology consulting.
          </p>
        </div>

        <div className="services-grid">
          {services.map(({ id, number, icon: Icon, title, summary, points }, i) => (
            <article className={`service-card ${spans[i]}`} key={id} id={id}>
              <div className="service-head">
                <span className="icon-tile icon-tile-lg" aria-hidden="true"><Icon /></span>
                <span className="service-number">{number}</span>
              </div>
              <div className="service-body">
                <div>
                  <h3>{title}</h3>
                  <p>{summary}</p>
                </div>
                <ul className="check-list">
                  {points.map(point => (
                    <li key={point}>
                      <LuCheck aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="services-foot">
          <p>Not sure which service fits? Tell us about your challenge and we&apos;ll point you in the right direction.</p>
          <a href="#contact" className="btn btn-outline">
            Discuss your requirement <LuArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
