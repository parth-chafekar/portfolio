import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/portfolio';

export function AwardsAndSkills() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const copyValue = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts
    }
  };

  return (
    <>
      <section id="skills" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">06 · Technical Toolkit</span>
            <h2 className="section-title">Software &amp; environment craft.</h2>
          </div>

          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="skill-card">
                <h3 className="skill-card-title">{group.title}</h3>
                <ul className="skill-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <div className="contact-box">
            <div>
              <span className="eyebrow">07 · Contact</span>
              <h2 className="section-title" style={{ marginTop: 10 }}>
                Open for 3D Game Art &amp; Environment roles.
              </h2>
              <p className="section-subtitle" style={{ marginTop: 12 }}>
                Based in {PROFILE.location}. Available for studio positions, game
                production teams, and freelance prop or environment commissions.
              </p>

              <div className="hero-actions" style={{ marginTop: 22 }}>
                <a
                  href={PROFILE.artstation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  ArtStation Portfolio <ArrowUpRight size={16} />
                </a>
                <a
                  href={PROFILE.vfxReel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  VFX &amp; CGI Reel <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <div className="contact-actions">
              <div className="contact-row">
                <span className="contact-value">{PROFILE.email}</span>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => copyValue(PROFILE.email, 'email')}
                >
                  {copiedField === 'email' ? (
                    <>
                      Copied <Check size={14} />
                    </>
                  ) : (
                    <>
                      Copy <Copy size={14} />
                    </>
                  )}
                </button>
              </div>

              <div className="contact-row">
                <span className="contact-value">{PROFILE.phone}</span>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => copyValue(PROFILE.phone, 'phone')}
                >
                  {copiedField === 'phone' ? (
                    <>
                      Copied <Check size={14} />
                    </>
                  ) : (
                    <>
                      Copy <Copy size={14} />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <footer className="footer" style={{ marginTop: 56 }}>
            <span>
              © {new Date().getFullYear()} {PROFILE.name}
            </span>
            <span>3D Game Art · Environments · Props · Unreal Engine 5</span>
          </footer>
        </div>
      </section>
    </>
  );
}
