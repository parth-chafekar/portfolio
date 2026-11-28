import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

export function ProjectsSection() {
  return (
    <section id="work" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">05 · Studio &amp; Game Experience</span>
          <h2 className="section-title">Production work &amp; freelance.</h2>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-card">
              <div>
                <div className="project-top">
                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    <div className="project-role">
                      {project.role} · {project.timeframe}
                    </div>
                  </div>
                  <span className="project-badge">
                    {project.highlight ?? project.category}
                  </span>
                </div>

                <p className="project-summary" style={{ marginTop: 12 }}>
                  {project.summary}
                </p>
              </div>

              <div>
                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {project.link && (
                  <a
                    href={project.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    style={{ marginTop: 12 }}
                  >
                    {project.link.label} <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
