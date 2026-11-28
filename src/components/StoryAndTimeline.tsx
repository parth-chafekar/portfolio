import { useEffect, useRef, useState } from 'react';
import { EDUCATION, PROFILE, STORY_CHAPTERS, type StorySceneId } from '../data/portfolio';
import { StoryStage3D } from './StoryStage3D';

export function StoryAndTimeline() {
  const [activeChapter, setActiveChapter] = useState<StorySceneId>('spark');
  const [activeEduIdx, setActiveEduIdx] = useState<number>(2); // Default highlight: MAAC APGDI
  const chapterRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-chapter-id') as StorySceneId | null;
            if (id) setActiveChapter(id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 }
    );

    Object.values(chapterRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const currentChapterObj =
    STORY_CHAPTERS.find((c) => c.id === activeChapter) ?? STORY_CHAPTERS[0];

  return (
    <section id="story" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">01 · My Story in 3D</span>
          <h2 className="section-title">From playing games to building worlds.</h2>
          <p className="section-subtitle">
            Scroll through the chapters below — the 3D stage transitions automatically to
            walk through each phase of my journey.
          </p>
        </div>

        <div className="story-scroll-layout">
          <div className="story-chapters">
            {STORY_CHAPTERS.map((chapter) => (
              <article
                key={chapter.id}
                ref={(el) => {
                  chapterRefs.current[chapter.id] = el;
                }}
                data-chapter-id={chapter.id}
                className={`story-chapter-card ${
                  activeChapter === chapter.id ? 'active' : ''
                }`}
              >
                <span className="eyebrow">{chapter.eyebrow}</span>
                <h3 className="story-chapter-title">{chapter.title}</h3>
                {chapter.text.map((paragraph) => (
                  <p key={paragraph} className="story-chapter-text">
                    {paragraph}
                  </p>
                ))}
                <div className="tag-row" style={{ marginTop: 14 }}>
                  {chapter.highlights.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="story-sticky-stage">
            <StoryStage3D
              activeChapter={activeChapter}
              chapterLabel={currentChapterObj.shadingLabel}
            />
            <div className="story-progress-bar">
              {STORY_CHAPTERS.map((chapter) => (
                <button
                  key={chapter.id}
                  type="button"
                  className={`story-progress-pill ${
                    activeChapter === chapter.id ? 'active' : ''
                  }`}
                  onClick={() => {
                    setActiveChapter(chapter.id);
                    chapterRefs.current[chapter.id]?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'center',
                    });
                  }}
                >
                  {chapter.number} · {chapter.id.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Education Progression */}
        <div className="story-bottom-grid">
          <div>
            <div className="eyebrow" style={{ marginBottom: 14 }}>
              Education &amp; Skill Progression (Hover to inspect)
            </div>
            <div className="timeline-stack">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className={`panel edu-card ${activeEduIdx === idx ? 'active' : ''}`}
                  onMouseEnter={() => setActiveEduIdx(idx)}
                  onClick={() => setActiveEduIdx(idx)}
                >
                  <div className="timeline-item-sub">{edu.step}</div>
                  <h3 className="timeline-item-title">{edu.institution}</h3>
                  <p className="timeline-item-detail" style={{ marginBottom: 10 }}>
                    {edu.degree}
                  </p>
                  <div className="tag-row">
                    {edu.unlocked.map((skill) => (
                      <span key={skill} className="tag">
                        + {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <div className="meta-block-title">Team &amp; Leadership</div>
              <p className="meta-list">{PROFILE.softSkills.join(' · ')}</p>
            </div>
            <div>
              <div className="meta-block-title">Languages</div>
              <p className="meta-list">{PROFILE.languages.join(', ')}</p>
            </div>
            <div>
              <div className="meta-block-title">Interests</div>
              <p className="meta-list">{PROFILE.interests.join(' · ')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
