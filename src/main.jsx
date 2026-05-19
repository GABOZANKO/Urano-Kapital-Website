import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const pillars = [
  'Artificial intelligence and compute',
  'Deep technology and industrial systems',
  'Advanced energy infrastructure',
  'Critical resources and supply chains',
  'Emerging financial infrastructure'
];

const formats = [
  'Deal-by-deal SPVs and syndications',
  'Private market secondary and pre-IPO opportunities',
  'Proprietary research and direct sourcing',
  'Regional platforms anchoring capital locally and scaling innovation ecosystems'
];

const thesis = [
  {
    title: 'Dynamic Capital',
    text: 'Flexible, opportunity-specific structures aligned to ownership, risk, and long-term value from day one.'
  },
  {
    title: 'Radical Technology',
    text: 'System-level technologies across AI infrastructure, advanced energy, industrial capability, and financial rails.'
  },
  {
    title: 'Strategic Resources',
    text: 'Critical inputs, supply chains, and regional platforms that enable resilient new industries to emerge.'
  }
];

function App() {
  const [page, setPage] = React.useState(() =>
    window.location.pathname.includes('strategy') ? 'strategy' : 'home'
  );

  React.useEffect(() => {
    const path = page === 'strategy' ? '/strategy' : '/';
    window.history.replaceState(null, '', path);
  }, [page]);

  return (
    <div className="site-shell">
      <Header page={page} setPage={setPage} />
      {page === 'strategy' ? <StrategyPage setPage={setPage} /> : <HomePage setPage={setPage} />}
      <Footer />
    </div>
  );
}

function Header({ page, setPage }) {
  return (
    <header className="site-header">
      <button className="brand-mark" onClick={() => setPage('home')} aria-label="Urano Kapital home">
        <span className="brand-symbol">UK</span>
        <span>
          <strong>Urano Kapital</strong>
          <small>Deep Tech Investment Platform</small>
        </span>
      </button>
      <nav aria-label="Main navigation">
        <button className={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>
          Platform
        </button>
        <button className={page === 'strategy' ? 'active' : ''} onClick={() => setPage('strategy')}>
          Strategy
        </button>
        <a href="mailto:team@urano.io">Contact</a>
      </nav>
    </header>
  );
}

function HomePage({ setPage }) {
  return (
    <main>
      <section className="hero-section">
        <div className="hero-media" aria-hidden="true">
          <div className="grid-plane" />
          <div className="orbital-line line-one" />
          <div className="orbital-line line-two" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow">Institutional deep tech capital</p>
          <h1>Urano Kapital</h1>
          <p>
            Urano Kapital invests across the core systems powering the next technological era:
            artificial intelligence, deep tech, advanced energy, critical resources, and emerging
            financial infrastructure.
          </p>
          <div className="hero-actions">
            <button onClick={() => setPage('strategy')}>Investment Strategy</button>
            <a href="mailto:team@urano.io">Partner With Us</a>
          </div>
        </div>
        <aside className="hero-panel" aria-label="Investment focus">
          <span>Strategic Focus</span>
          <strong>AI × Energy × Resources × Financial Infrastructure</strong>
          <p>Backing foundational layers that enable new industries and markets to emerge.</p>
        </aside>
      </section>

      <section className="content-band">
        <div className="section-heading">
          <p className="eyebrow">Strategic focus</p>
          <h2>Core systems behind the next economy</h2>
        </div>
        <div className="pillar-grid">
          {pillars.map((pillar) => (
            <article className="pillar-card" key={pillar}>
              <span />
              <h3>{pillar}</h3>
            </article>
          ))}
        </div>
        <p className="wide-copy">
          From AI and compute to next-generation energy and strategic supply chains, Urano Kapital
          targets the foundational layers that enable new industries and markets to emerge.
        </p>
      </section>

      <section className="split-section">
        <div>
          <p className="eyebrow">Execution model</p>
          <h2>Flexible capital for complex opportunities</h2>
          <p>
            Urano Kapital operates as a global, multi-stage investment platform deploying capital
            through flexible, opportunity-specific structures, combining private equity ownership
            with selective venture and structured investments.
          </p>
        </div>
        <div className="format-list">
          {formats.map((item) => (
            <div className="format-row" key={item}>
              <span />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="life3-section">
        <div className="life3-mark">
          <span>Partner Platform</span>
          <strong>LIFE3</strong>
        </div>
        <div>
          <p className="eyebrow">Capital formation partner</p>
          <h2>LIFE3 originates, structures, and executes</h2>
          <p>
            LIFE3 is the investment banking and capital formation platform behind Urano Kapital,
            originating deal flow, structuring cross-border transactions, and supporting the
            execution of complex technology and infrastructure investments globally.
          </p>
        </div>
      </section>

      <FounderSection />
    </main>
  );
}

function FounderSection() {
  return (
    <section className="founder-section">
      <div className="founder-portrait" aria-hidden="true">
        <span>GZ</span>
      </div>
      <div>
        <p className="eyebrow">Founder</p>
        <h2>Gabriel Žanko</h2>
        <p className="founder-title">CEO of LIFE3 and General Partner of Urano Kapital</p>
        <p>
          Gabriel Žanko brings more than 20 years of experience across finance,
          telecommunications, and deep technology. Through LIFE3, he has supported the structuring
          and raising of tens of millions of dollars for global technology and infrastructure
          ventures, while building platforms that connect capital with emerging systems across AI,
          energy, and advanced financial infrastructure.
        </p>
        <p>
          After early roles at PwC, Nokia, and Siemens, he founded platforms connecting
          institutional capital with emerging technologies. His work spans deep tech, energy
          infrastructure, and next-generation financial systems across Europe, the Middle East,
          Asia, and the Americas.
        </p>
      </div>
    </section>
  );
}

function StrategyPage({ setPage }) {
  return (
    <main>
      <section className="strategy-hero">
        <p className="eyebrow">Investment strategy</p>
        <h1>Dynamic Capital × Radical Technology × Strategic Resources</h1>
        <p>
          Urano Kapital invests in the foundational systems shaping the next technological era:
          deep technology, advanced energy, and strategic resources.
        </p>
      </section>

      <section className="content-band strategy-band">
        <div className="section-heading">
          <p className="eyebrow">Thesis intersection</p>
          <h2>Where capital, technology, and geography converge</h2>
        </div>
        <div className="thesis-grid">
          {thesis.map((item) => (
            <article className="thesis-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="split-section">
        <div>
          <p className="eyebrow">How we deploy capital</p>
          <h2>Each investment is structured independently</h2>
        </div>
        <div className="prose-stack">
          <p>
            We deploy capital through flexible, opportunity-specific structures, combining private
            equity ownership, selective venture investments, and deal-by-deal SPVs and syndications.
          </p>
          <p>
            Rather than forcing capital into fixed mandates, we structure each investment
            independently, aligning ownership, risk, and long-term value from day one.
          </p>
          <p>
            In practice, this may involve forming dedicated vehicles alongside local partners,
            institutions, or co-investors to anchor capital in strategic projects, including advanced
            energy or industrial infrastructure initiatives within specific regions.
          </p>
        </div>
      </section>

      <section className="regional-section">
        <div>
          <p className="eyebrow">Regional anchoring</p>
          <h2>Capital close to where infrastructure is built</h2>
          <p>
            Urano Kapital anchors global capital in specific regions and markets, partnering
            locally to deploy capital into tangible, system-level technologies. We invest close to
            where infrastructure is built and adopted, supporting advanced energy, industrial
            capabilities, and critical supply chains that strengthen regional ecosystems while
            generating durable returns.
          </p>
        </div>
      </section>

      <section className="philosophy-section">
        <p className="eyebrow">Our philosophy</p>
        <h2>Thesis-driven. Structure-flexible. Long-term focused.</h2>
        <p>
          Urano Kapital combines dynamic investment structures with ownership in foundational
          assets, from AI infrastructure and advanced energy to strategic resources and
          next-generation financial systems. This approach enables Urano Kapital to back
          unconventional opportunities while remaining disciplined, resilient, and long-term
          focused.
        </p>
        <button onClick={() => setPage('home')}>Return to Platform</button>
      </section>
    </main>
  );
}

function Footer() {
  return (
    <footer>
      <div>
        <strong>Urano Kapital</strong>
        <p>Deep tech investment platform for system-level technologies.</p>
      </div>
      <a href="mailto:team@urano.io">team@urano.io</a>
    </footer>
  );
}

createRoot(document.getElementById('root')).render(<App />);
