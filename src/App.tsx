import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Background3D } from './components/Background3D';
import { Viewport3D } from './components/Viewport3D';
import { StoryAndTimeline } from './components/StoryAndTimeline';
import { ArtStationGallery } from './components/ArtStationGallery';
import { CompetitionExplainer } from './components/CompetitionExplainer';
import { PipelineSection } from './components/PipelineSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AwardsAndSkills } from './components/AwardsAndSkills';
import { PROFILE, type ShadingMode } from './data/portfolio';

export function App() {
  const [shadingMode, setShadingMode] = useState<ShadingMode>('lit');

  return (
    <div id="top">
      <Background3D />
      <Navbar />

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <span className="eyebrow">3D Game &amp; Environment Artist</span>
              <h1 className="hero-title">
                Building worlds with <em>clean topology</em> &amp; purpose.
              </h1>
              <p className="hero-desc">
                I’m {PROFILE.name} — a 3D Game Artist focused on game-ready environments
                and props, from fast grey blockouts and reference analysis to trim sheets,
                LODs, and final presentation in Unreal Engine 5.
              </p>

              <div className="hero-actions">
                <a href="#story" className="btn btn-primary">
                  Experience My Story in 3D <ArrowDownRight size={16} />
                </a>
                <a
                  href={PROFILE.artstation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  ArtStation <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="hero-metrics">
                <div>
                  <div className="metric-value">1st Prize</div>
                  <div className="metric-label">The Magic of CGI</div>
                </div>
                <div>
                  <div className="metric-value">5 Months</div>
                  <div className="metric-label">Intestellar Design Studio</div>
                </div>
                <div>
                  <div className="metric-value">Full Pipeline</div>
                  <div className="metric-label">Greybox to UE5 Render</div>
                </div>
              </div>
            </div>

            <Viewport3D
              shadingMode={shadingMode}
              onShadingModeChange={setShadingMode}
            />
          </div>
        </section>

        <StoryAndTimeline />
        <ArtStationGallery />
        <CompetitionExplainer />
        <PipelineSection />
        <ProjectsSection />
        <AwardsAndSkills />
      </main>
    </div>
  );
}

export default App;
