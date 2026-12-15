import { useEffect, useState } from 'react'
import './App.css'
import { CopyEmail } from './components/CopyEmail'
import { Giraffe } from './components/Giraffe'
import { details, profile, projects } from './data/projects'
import type { ProjectId } from './data/projects'
import { useAnimatedGrowth } from './hooks/useAnimatedGrowth'

export default function App() {
  const [selected, setSelected] = useState<number | null>(null)
  const [fedIds, setFedIds] = useState<ProjectId[]>([])
  const [zoom, setZoom] = useState<{ src: string; caption: string } | null>(
    null,
  )
  const project = selected === null ? null : projects[selected]
  const detail = project ? details[project.id] : null
  const growth = fedIds.length
  const animatedGrowth = useAnimatedGrowth(growth)
  const isGrowing = Math.abs(animatedGrowth - growth) > 0.001

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [selected])

  useEffect(() => {
    if (!zoom) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoom(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoom])

  function feedProject(id: ProjectId) {
    setFedIds((previous) =>
      previous.includes(id) ? previous : [...previous, id],
    )
    setSelected(null)
  }

  return (
    <div className="app">
      <header className="site-header">
        <button
          className="brand"
          onClick={() => setSelected(null)}
          aria-label="홈으로 돌아가기"
        >
          GIRIN
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-sub">/ 성장 기록</span>
        </button>
        <div className="header-right">
          <span className="header-note">더 높이, 더 단단하게.</span>
          <nav className="header-links" aria-label="바로가기">
            <a
              className="header-link is-primary"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            {profile.resume && (
              <a
                className="header-link"
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                이력서
              </a>
            )}
            {profile.email && <CopyEmail email={profile.email} label="연락처" />}
          </nav>
        </div>
        <div className="header-stripe" aria-hidden="true" />
      </header>

      <main>
        {project === null ? (
          <section className="home panel" key="home">
            <div className="introduction">
              <p className="eyebrow">
                <span>A JOURNEY OF GROWTH</span>
                <span className="eyebrow-line" aria-hidden="true" />
              </p>
              <h1>
                이 기린은
                <br />
                <span className="title-highlight">경험</span>을 먹고
                <br />
                자랍니다<span className="title-period">.</span>
              </h1>
              <p className="identity">
                <strong>
                  {profile.name && `${profile.name} · `}
                  {profile.role}
                </strong>
                <span>Python · Flask · SQL · JavaScript</span>
              </p>
              <p className="intro-description">
                화면을 만드는 것에서 시작해,
                <br />
                서버와 데이터를 연결하고 AI를 서비스로.
                <br />
                프로젝트를 살펴보고 경험을 먹여주세요.
              </p>
              <div
                className="progress"
                aria-live="polite"
                aria-label={`쌓인 경험 ${growth} / 4`}
              >
                <span className="progress-label">쌓인 경험</span>
                <strong>{growth}</strong>
                <span className="progress-total">/ 4</span>
                <span className="progress-segments" aria-hidden="true">
                  {projects.map((item, index) => (
                    <span
                      className={index < growth ? 'is-filled' : ''}
                      key={item.id}
                    />
                  ))}
                </span>
              </div>
            </div>

            <div className="scene">
              <Giraffe growth={animatedGrowth} />
              <p className="scene-badge" aria-hidden="true">
                경험을 먹이면 목이 자라요 ↑
              </p>
              <p className="scene-caption" aria-live="polite">
                {isGrowing
                  ? '경험이 쌓이며, 새로운 풍경이 열리고 있습니다.'
                  : growth === 4
                  ? '경험이 쌓일수록, 바라보는 세계도 넓어졌습니다.'
                  : '작은 경험 하나가 다음 성장을 지탱합니다.'}
              </p>
            </div>

            <section className="menu-section" aria-labelledby="menu-title">
              <div className="menu-heading">
                <h2 id="menu-title">오늘의 경험 메뉴</h2>
                <p>EXPERIENCE MENU — 골라서 먹여주세요</p>
              </div>

              <div className="food-list" aria-label="프로젝트 먹이">
                {projects.map((item, index) => {
                  const completed = fedIds.includes(item.id)

                  return (
                    <button
                      className={`food-card ${completed ? 'is-fed' : ''}`}
                      key={item.id}
                      onClick={() => setSelected(index)}
                      disabled={isGrowing}
                      aria-label={`${item.name}, ${item.capability}${
                        completed ? ', 경험 완료' : ''
                      }`}
                    >
                      <span className="food-ghost-number" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="food-top">
                        <span className="leaf" aria-hidden="true" />
                        <span>
                          {completed
                            ? '경험 완료 ✓'
                            : `EXPERIENCE 0${index + 1}`}
                        </span>
                      </span>
                      <h3>{item.name}</h3>
                      <p>{item.capability}</p>
                      <span className="food-link">
                        {completed ? '다시 살펴보기 ↗' : '경험 살펴보기 ↗'}
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>

            {growth === 4 && !isGrowing && (
              <div className="finale">
                <p className="finale-eyebrow">GROWTH COMPLETE</p>
                <p className="finale-title">단단히 딛고, 더 높은 곳으로.</p>
                <p className="finale-description">
                  아직 만나지 않은 경험들이 기다리고 있습니다.
                </p>
                <div className="finale-links">
                  <a href={profile.github} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                  {profile.resume && (
                    <a href={profile.resume} target="_blank" rel="noopener noreferrer">
                      이력서 ↗
                    </a>
                  )}
                  {profile.email && <CopyEmail email={profile.email} label="연락하기" />}
                </div>
              </div>
            )}
          </section>
        ) : (
          <section className="detail panel" key={project.id}>
            <button className="back-button" onClick={() => setSelected(null)}>
              ← 기린에게 돌아가기
            </button>

            <div className="detail-layout">
              <aside className="bone-navigation" aria-label="성장 단계">
                <p className="eyebrow">
                  <span>GROWTH STRUCTURE</span>
                </p>
                <div className="bone-list">
                  {projects.map((item, index) => {
                    const completed = fedIds.includes(item.id)

                    return (
                      <button
                        key={item.id}
                        className={`bone ${selected === index ? 'active' : ''} ${
                          completed ? 'is-fed' : ''
                        }`}
                        onClick={() => setSelected(index)}
                        aria-current={selected === index ? 'step' : undefined}
                        aria-label={`${index + 1}단계 ${item.name}${
                          completed ? ', 경험 완료' : ''
                        }`}
                      >
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        {completed && (
                          <span className="bone-check" aria-hidden="true">
                            ✓
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
                <p className="bone-note">경험이 성장을 지탱합니다.</p>
              </aside>

              <article className="project-content">
                <p className="eyebrow">
                  <span>
                    EXPERIENCE 0{(selected ?? 0) + 1} / {project.name}
                  </span>
                  <span className="eyebrow-line" aria-hidden="true" />
                </p>
                <h1>{project.title}</h1>
                <p className="project-description">{project.description}</p>

                <dl className="project-meta">
                  {project.meta.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>

                {detail && detail.images.length > 0 && (
                  <div className="gallery">
                    {detail.images.map((shot) => (
                      <button
                        type="button"
                        className="shot"
                        key={shot.src}
                        onClick={() => setZoom(shot)}
                      >
                        <img src={shot.src} alt={shot.caption} loading="lazy" />
                        <span>{shot.caption}</span>
                      </button>
                    ))}
                  </div>
                )}

                {detail && (
                  <section className="role-card">
                    <p className="section-label">MY ROLE</p>
                    <p className="role-summary">{detail.role}</p>
                    <ul className="contrib-list">
                      {detail.contributions.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                )}

                {detail?.trouble && (
                  <section className="trouble">
                    <p className="section-label">PROBLEM → SOLUTION</p>
                    <div className="trouble-grid">
                      <div>
                        <strong>문제</strong>
                        <p>{detail.trouble.problem}</p>
                      </div>
                      <span className="trouble-arrow" aria-hidden="true">
                        →
                      </span>
                      <div>
                        <strong>해결</strong>
                        <p>{detail.trouble.solution}</p>
                      </div>
                    </div>
                  </section>
                )}

                <p className="project-limit">
                  <strong>한계와 개선 방향</strong> {project.limit}
                </p>

                <div className="detail-actions">
                  <a
                    className="repository-link"
                    href={project.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub에서 구현 과정 보기 ↗
                  </a>

                  {fedIds.includes(project.id) ? (
                    <button
                      className="primary-button completed-button"
                      onClick={() => setSelected(null)}
                    >
                      이미 성장에 더해진 경험 ✓
                    </button>
                  ) : (
                    <button
                      className="primary-button"
                      onClick={() => feedProject(project.id)}
                    >
                      이 경험으로 먹이 주기 →
                    </button>
                  )}
                </div>
              </article>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <span>계속 배우고, 연결하고, 성장합니다.</span>
        <span className="footer-portfolio">
          PORTFOLIO{profile.name && ` — ${profile.name}`}
        </span>
      </footer>

      {zoom && (
        <div
          className="lightbox"
          onClick={() => setZoom(null)}
          role="dialog"
          aria-label="이미지 확대"
        >
          <img src={zoom.src} alt={zoom.caption} />
          <p>{zoom.caption} · 클릭하거나 Esc로 닫기</p>
        </div>
      )}
    </div>
  )
}
