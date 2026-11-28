import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ARTSTATION_WORKS, PROFILE } from '../data/portfolio';

export function ArtStationGallery() {
  const [showWireframes, setShowWireframes] = useState(false);

  return (
    <section id="artstation" className="section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">02 · ArtStation Showcase</span>
            <h2 className="section-title">High-res renders &amp; wireframes.</h2>
            <p className="section-subtitle">
              Real-time environments, props, and topology breakdowns from{' '}
              <a
                href={PROFILE.artstation}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent)', textDecoration: 'underline' }}
              >
                artstation.com/curious5d
              </a>
              . Hover any card to inspect its wireframe/breakdown pass.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn ${showWireframes ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setShowWireframes((prev) => !prev)}
            >
              {showWireframes ? 'Showing Wireframes' : 'Show All Wireframes'}
            </button>
            <a
              href={PROFILE.artstation}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Full ArtStation <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="artstation-grid">
          {ARTSTATION_WORKS.map((work, idx) => (
            <a
              key={work.id}
              href={work.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`artstation-card ${idx === 0 ? 'artstation-card-featured' : ''} ${
                showWireframes ? 'force-wireframe' : ''
              }`}
            >
              <div className="artstation-thumb-wrap">
                <img
                  src={work.thumbnail}
                  alt={work.title}
                  loading="lazy"
                  className="artstation-thumb artstation-thumb-render"
                />
                {work.wireframe && (
                  <img
                    src={work.wireframe}
                    alt={`${work.title} — ${work.wireframeLabel ?? 'Wireframe'}`}
                    loading="lazy"
                    className="artstation-thumb artstation-thumb-wireframe"
                  />
                )}
                <span className="artstation-tag">{work.tag}</span>
                {work.wireframe && (
                  <span className="artstation-wire-badge">
                    {showWireframes ? work.wireframeLabel : 'Hover: Wireframe'}
                  </span>
                )}
              </div>
              <div className="artstation-meta">
                <span className="artstation-title">{work.title}</span>
                <ArrowUpRight size={15} className="artstation-arrow" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
