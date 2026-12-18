import { useEffect } from 'react'
import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

const iconPaths = {
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4 4" />
    </>
  ),
  chair: (
    <>
      <path d="M7 11V5.5A1.5 1.5 0 0 1 8.5 4h7A1.5 1.5 0 0 1 17 5.5V11" />
      <path d="M5 11h14v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM7 17v3m10-3v3" />
    </>
  ),
  pin: (
    <>
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.2" />
    </>
  ),
  sparkle: (
    <>
      <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
      <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
    </>
  ),
  wifi: (
    <>
      <path d="M4 9a12 12 0 0 1 16 0M7 12a7.5 7.5 0 0 1 10 0m-7 3a3 3 0 0 1 4 0" />
      <circle cx="12" cy="18" r=".8" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 7v5h-5M4 17v-5h5" />
      <path d="M5.5 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.5-3" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8 12 2.5 2.5L16 9" />
    </>
  ),
}

function Icon({ name }) {
  return (
    <svg
      aria-hidden="true"
      className="card-icon"
      fill="none"
      viewBox="0 0 24 24"
    >
      {iconPaths[name]}
    </svg>
  )
}

function SectionHeading({ id, eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      <p className="section-description">{description}</p>
    </div>
  )
}

function Header() {
  return (
    <header className="site-header">
      <a aria-label={content.brand} className="brand" href="#home">
        <span aria-hidden="true" className="brand-mark">
          <span />
        </span>
        <span>{content.brand}</span>
      </a>
      <nav
        aria-label={content.accessibility.mainNavigation}
        className="main-nav"
      >
        {content.navigation.map((item) => (
          <a href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="header-link" href="#how-it-works">
        {content.hero.secondaryAction}
        <span aria-hidden="true">↗</span>
      </a>
    </header>
  )
}

function HeroPreview() {
  const hero = content.hero

  return (
    <div aria-label={hero.previewLabel} className="preview-wrap" role="img">
      <div className="preview-orbit orbit-one" />
      <div className="preview-orbit orbit-two" />
      <div className="preview-card">
        <div className="preview-card-top">
          <div className="preview-window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span>{hero.previewLabel}</span>
          <span aria-hidden="true" className="preview-menu">•••</span>
        </div>
        <div className="preview-card-content">
          <p className="preview-kicker">{hero.previewStatus}</p>
          <h2>{hero.previewTitle}</h2>
          <p className="preview-subtitle">{hero.previewSubtitle}</p>
          <div className="preview-search">
            <Icon name="pin" />
            <span>{hero.previewLocation}</span>
            <span aria-hidden="true" className="search-arrow">↗</span>
          </div>
          <div className="preview-result">
            <div className="preview-result-art" aria-hidden="true">
              <span className="art-sun" />
              <span className="art-window" />
              <span className="art-cup" />
            </div>
            <div className="preview-result-copy">
              <span className="result-label">{hero.previewStatus}</span>
              <strong>{hero.previewCafe}</strong>
              <span>{hero.previewCafeDetail}</span>
            </div>
            <span aria-hidden="true" className="result-arrow">↗</span>
          </div>
          <div className="preview-tags">
            {hero.previewTags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <p className="preview-note">{hero.previewNote}</p>
        </div>
      </div>
      <div aria-hidden="true" className="floating-note">
        <span className="floating-note-icon">
          <Icon name="sparkle" />
        </span>
        <span>{hero.previewStatus}</span>
      </div>
    </div>
  )
}

function App() {
  useEffect(() => {
    document.title = content.meta.title
  }, [])

  return (
    <>
      <Header />
      <main>
        <section aria-labelledby="hero-title" className="hero-section" id="home">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">
                <span aria-hidden="true" className="eyebrow-dot" />
                {content.hero.eyebrow}
              </p>
              <h1 id="hero-title">
                {content.hero.title.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h1>
              <p className="hero-description">{content.hero.description}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#waitlist">
                  {content.waitlist.cta}
                  <span aria-hidden="true">↗</span>
                </a>
                <a className="button button-text" href="#how-it-works">
                  {content.hero.secondaryAction}
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="hero-trust">
                <span aria-hidden="true" className="trust-stars">✳</span>
                <span>{content.hero.previewNote}</span>
              </div>
            </div>
            <HeroPreview />
          </div>
          <a
            aria-label={content.accessibility.scrollToProblem}
            className="scroll-cue"
            href="#problem"
          >
            <span aria-hidden="true" />
          </a>
        </section>

        <section
          aria-labelledby="problem-title"
          className="content-section problem-section"
          id="problem"
        >
          <div className="section-inner">
            <SectionHeading
              description={content.problem.description}
              eyebrow={content.problem.eyebrow}
              id="problem-title"
              title={content.problem.title}
            />
            <div className="problem-grid">
              {content.problem.cards.map((card) => (
                <article className="problem-card" key={card.number}>
                  <div className="card-topline">
                    <span className="icon-tile">
                      <Icon name={card.icon} />
                    </span>
                    <span className="card-number">{card.number}</span>
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="features-title"
          className="content-section features-section"
          id="features"
        >
          <div className="section-inner">
            <SectionHeading
              description={content.features.description}
              eyebrow={content.features.eyebrow}
              id="features-title"
              title={content.features.title}
            />
            <div className="features-grid">
              {content.features.cards.map((card, index) => (
                <article className="feature-card" key={card.title}>
                  <span className="feature-index">
                    0{index + 1}
                  </span>
                  <span className="icon-tile">
                    <Icon name={card.icon} />
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span aria-hidden="true" className="feature-decoration">✳</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="steps-title"
          className="content-section steps-section"
          id="how-it-works"
        >
          <div className="section-inner">
            <SectionHeading
              description={content.howItWorks.description}
              eyebrow={content.howItWorks.eyebrow}
              id="steps-title"
              title={content.howItWorks.title}
            />
            <div className="steps-grid">
              {content.howItWorks.steps.map((step, index) => (
                <article className="step-card" key={step.number}>
                  <div className="step-visual">
                    <span className="step-number">{step.number}</span>
                    <span className="step-icon">
                      <Icon name={step.icon} />
                    </span>
                    {index < content.howItWorks.steps.length - 1 && (
                      <span aria-hidden="true" className="step-connector">→</span>
                    )}
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
            <div className="closing-note">
              <span aria-hidden="true">✳</span>
              <p>{content.howItWorks.closingNote}</p>
              <span aria-hidden="true">✳</span>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="faq-title"
          className="content-section faq-section"
          id="faq"
        >
          <div className="section-inner">
            <SectionHeading
              description={content.faq.description}
              eyebrow={content.faq.eyebrow}
              id="faq-title"
              title={content.faq.title}
            />
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Waitlist />
      </main>
      <footer className="site-footer">
        <a aria-label={content.brand} className="brand footer-brand" href="#home">
          <span aria-hidden="true" className="brand-mark">
            <span />
          </span>
          <span>{content.brand}</span>
        </a>
        <p>{content.footer.tagline}</p>
        <span className="copyright">{content.footer.copyright}</span>
      </footer>
    </>
  )
}

export default App
