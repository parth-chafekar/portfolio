import { PIPELINE_STAGES } from '../data/portfolio';

export function PipelineSection() {
  return (
    <section id="pipeline" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">04 · Production Workflow</span>
          <h2 className="section-title">From grey blockout to engine-ready render.</h2>
        </div>

        <div className="pipeline-grid">
          {PIPELINE_STAGES.map((stage) => (
            <article key={stage.id} className="pipeline-card">
              <div>
                <div className="step-num">STAGE {stage.step}</div>
                <h3 className="step-title">{stage.title}</h3>
                <p style={{ margin: '0 0 12px', color: 'var(--text-muted)', fontSize: '0.86rem' }}>
                  {stage.summary}
                </p>
              </div>

              <div className="tag-row">
                {stage.tools.map((tool) => (
                  <span key={tool} className="tag">
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
