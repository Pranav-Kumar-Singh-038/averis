import { useState } from 'react';
import { LuPlus, LuMinus } from 'react-icons/lu';
import { insights } from '../data/content.js';

export default function Insights() {
  const [open, setOpen] = useState(null);

  return (
    <section className="section" id="insights" aria-labelledby="insights-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Insights</p>
          <h2 id="insights-title">Knowledge and expertise.</h2>
          <p className="section-lede">
            Practical thinking on enterprise AI, finance automation and digital transformation —
            published regularly.
          </p>
        </div>

        <div className="insights-list">
          {insights.map((article, i) => {
            const isOpen = open === article.slug;
            const panelId = `article-panel-${article.slug}`;
            return (
              <article className={`insight${isOpen ? ' open' : ''}`} key={article.slug}>
                <div className="insight-main">
                  <div className="insight-meta">
                    <span className="insight-index">{String(i + 1).padStart(2, '0')}</span>
                    <span className="tag">{article.category}</span>
                  </div>
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                </div>
                <button
                  type="button"
                  className="insight-toggle"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  aria-label={isOpen ? `Show less: ${article.title}` : `Read article: ${article.title}`}
                  onClick={() => setOpen(isOpen ? null : article.slug)}
                >
                  {isOpen ? <LuMinus aria-hidden="true" /> : <LuPlus aria-hidden="true" />}
                </button>
                {isOpen && (
                  <div className="insight-body" id={panelId}>
                    {article.body.map((paragraph, j) => <p key={j}>{paragraph}</p>)}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
