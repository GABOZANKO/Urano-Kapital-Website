import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const focusAreas = [
  'Artificial intelligence and compute',
  'Advanced energy and industrial systems',
  'Critical resources and supply chains',
  'Emerging financial infrastructure'
];

const capitalFormats = [
  'Deal-by-deal SPVs and syndications',
  'Private market secondary and pre-IPO opportunities',
  'Proprietary research and direct sourcing',
  'Regional platforms with local partners and institutions'
];

const frontierThemes = [
  'Green energy transition: hydrogen, solar, wind, and next-generation energy systems',
  'Space exploration, strategic resources, and innovative natural resource extraction',
  'Decentralized infrastructure, Web3, and emerging financial rails',
  'AI, quantum computing, AGI, and computational frontiers'
];

const thesis = [
  ['Dynamic Capital', 'Opportunity-specific structures aligned to ownership, risk, and duration.'],
  ['Radical Technology', 'System-level innovation across AI, energy, infrastructure, and financial rails.'],
  ['Strategic Resources', 'Critical inputs and geographies that strengthen long-term industrial resilience.']
];

const metrics = [
  ['8+', 'years building the platform'],
  ['20+', 'years global operating experience'],
  ['5', 'core system investment domains']
];

const marketSignals = [
  ['AI Compute', 'Capacity', '+ high demand'],
  ['Copper', 'Industrial input', 'watchlist'],
  ['Uranium', 'Advanced energy', 'strategic'],
  ['Gold', 'Reserve asset', 'defensive'],
  ['Brent', 'Energy benchmark', 'macro'],
  ['Nasdaq', 'Technology beta', 'signal']
];

const artPanels = [
  ['/urano-art-energy.jpg', 'Energy abstraction'],
  ['/urano-art-glass-warm.jpg', 'Capital flow abstraction'],
  ['/urano-art-glass-blue.jpg', 'Digital infrastructure abstraction'],
  ['/urano-art-systems.jpg', 'Systems abstraction']
];

function App() {
  const [page, setPage] = React.useState(() =>
    window.location.pathname.includes('strategy') ? 'strategy' : 'home'
  );

  React.useEffect(() => {
    window.history.replaceState(null, '', page === 'strategy' ? '/strategy' : '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  return (
    <div className="site-shell">
      <Header page={page} setPage={setPage} />
      {page === 'strategy' ? <StrategyPage setPage={setPage} /> : <HomePage setPage={setPage} />}
      <Footer setPage={setPage} />
    </div>
  );
}

function Header({ page, setPage }) {
  return (
    <header className="site-header">
      <button className="brand-button" onClick={() => setPage('home')} aria-label="Urano Kapital home">
        <img src="/urano-logo.png" alt="" />
        <span>Urano Kapital</span>
      </button>
      <nav aria-label="Main navigation">
        <button className={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>
          Platform
        </button>
        <button className={page === 'strategy' ? 'active' : ''} onClick={() => setPage('strategy')}>
          Strategy
        </button>
        <a href="https://www.mobileyourlife.com/" target="_blank" rel="noreferrer">
          Mobile Your Life
        </a>
        <a href="mailto:team@urano.io">Contact</a>
      </nav>
    </header>
  );
}

function HomePage({ setPage }) {
  return (
    <main>
      <section className="hero">
        <figure className="hero-image">
          <img src="/urano-hero-abstract.png" alt="Abstract architecture representing deep tech infrastructure" />
        </figure>
        <div className="hero-copy">
          <p className="kicker">Institutional deep tech capital</p>
          <h1>Urano Kapital</h1>
          <p className="lead">
            Urano Kapital invests across the core systems powering the next technological era:
            artificial intelligence, deep tech, advanced energy, critical resources, and emerging
            financial infrastructure.
          </p>
          <div className="hero-actions">
            <button onClick={() => setPage('strategy')}>Investment Strategy</button>
            <a href="mailto:team@urano.io">Investment Partnerships</a>
          </div>
        </div>
      </section>

      <section className="metrics-strip" aria-label="Urano Kapital platform metrics">
        {metrics.map(([value, label]) => (
          <div key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="intro-grid">
        <div>
          <p className="kicker">Development phase</p>
          <h2>Foundational layers for new industries and markets.</h2>
        </div>
        <p>
          Urano Kapital is currently in its pre-investment and platform development phase, designing
          a next-generation investment platform that blends venture capital, hedge fund, and private
          equity strategies to back breakthrough technologies with industrial relevance and global
          urgency.
        </p>
      </section>

      <section className="art-grid" aria-label="Urano Kapital visual thesis">
        {artPanels.map(([src, label]) => (
          <figure key={src}>
            <img src={src} alt={label} />
          </figure>
        ))}
      </section>

      <section className="list-section">
        <p className="section-label">Core systems</p>
        <div className="line-list">
          {focusAreas.map((item) => (
            <div className="line-row" key={item}>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="two-column compact-section">
        <div>
          <p className="kicker">Frontier focus</p>
          <h2>Research-driven capital for scientific and industrial breakthroughs.</h2>
        </div>
        <div>
          <p>
            The platform is being built around technologies that sit at the intersection of
            cutting-edge science, scalable market potential, and geopolitical relevance.
          </p>
          <ul className="quiet-list">
            {frontierThemes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="image-statement">
        <img src="/urano-art-glass-violet.jpg" alt="Abstract color field representing capital and technology systems" />
        <div>
          <p className="kicker">Investment thesis</p>
          <h2>Capital deployed where new systems are built.</h2>
          <p>
            We focus on technologies that move from research and financial structure into physical
            infrastructure, industrial capacity, and long-term strategic advantage.
          </p>
        </div>
      </section>

      <section className="two-column">
        <div>
          <p className="kicker">Execution model</p>
          <h2>Flexible capital for complex technology and infrastructure investments.</h2>
        </div>
        <div>
          <p>
            Urano Kapital operates as a global, multi-stage investment platform deploying capital
            through flexible, opportunity-specific structures, combining private equity ownership
            with selective venture and structured investments.
          </p>
          <ul className="quiet-list">
            {capitalFormats.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="two-column subtle">
        <div>
          <p className="kicker">Global platform</p>
          <h2>Operating within the LIFE3 umbrella with a global capital network.</h2>
        </div>
        <p>
          Urano Kapital is currently operating within the LIFE3 umbrella in Bogotá, with Zurich
          positioned as the next global hub and a capital network extending across Monaco, Frankfurt,
          London, and Milano. The platform is designed to collaborate with scientific hubs,
          innovation centers, visionary founders, strategic LPs, and regional partners.
        </p>
      </section>

      <MarketPulse />

      <section className="partner-section">
        <a className="partner-logo" href="https://www.mobileyourlife.com/" target="_blank" rel="noreferrer">
          <img src="/life3-logo.png" alt="LIFE3 logo" />
        </a>
        <div>
          <p className="kicker">Partner platform</p>
          <h2>Investment banking and capital formation behind Urano Kapital.</h2>
          <p>
            LIFE3 originates deal flow, structures cross-border transactions, and supports the
            execution of complex technology and infrastructure investments globally.
          </p>
          <a className="text-link" href="https://www.mobileyourlife.com/" target="_blank" rel="noreferrer">
            Visit Mobile Your Life
          </a>
        </div>
      </section>

      <FounderSection />
    </main>
  );
}

function MarketPulse() {
  return (
    <section className="market-section">
      <div>
        <p className="kicker">Market pulse</p>
        <h2>Monitoring the inputs behind system-level value creation.</h2>
        <p>
          A configurable intelligence layer for commodities, public technology benchmarks, energy
          inputs, and private-market signals. Live market feeds can be connected through a dedicated
          data provider in the next build phase.
        </p>
      </div>
      <div className="terminal" aria-label="Market pulse terminal prototype">
        <div className="terminal-top">
          <span />
          <span />
          <span />
          <strong>URANO / SIGNALS</strong>
        </div>
        <div className="terminal-grid">
          {marketSignals.map(([name, className, status]) => (
            <div className="terminal-row" key={name}>
              <span>{name}</span>
              <span>{className}</span>
              <strong>{status}</strong>
            </div>
          ))}
        </div>
        <p>Prototype interface. Not live market data.</p>
      </div>
    </section>
  );
}

function FounderSection() {
  return (
    <section className="founder-section">
      <figure className="founder-image">
        <img src="/gabriel-zanko.jpg" alt="Gabriel Žanko" />
      </figure>
      <div>
        <p className="kicker">Founder</p>
        <h2>Gabriel Žanko</h2>
        <p className="founder-role">CEO of LIFE3 and General Partner of Urano Kapital</p>
        <p>
          Gabriel Žanko combines a background in finance, technology, and capital markets with more
          than 20 years of global operating experience. After early roles at PwC, Nokia, and Siemens,
          he founded platforms connecting institutional capital with emerging technologies.
        </p>
        <p>
          Through LIFE3, he has supported the structuring and raising of tens of millions of dollars
          for global technology and infrastructure ventures across Europe, the Middle East, Asia, and
          the Americas. At Urano Kapital, he leads a hands-on, execution-focused approach to investing
          in system-level technologies.
        </p>
        <a className="text-link" href="https://www.linkedin.com/in/gabrielzanko/" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </section>
  );
}

function StrategyPage({ setPage }) {
  return (
    <main>
      <section className="strategy-hero">
        <p className="kicker">Investment strategy</p>
        <h1>Dynamic Capital × Radical Technology × Strategic Resources</h1>
        <p className="lead">
          Urano Kapital invests in the foundational systems shaping the next technological era: deep
          technology, advanced energy, and strategic resources.
        </p>
      </section>

      <section className="strategy-visual">
        <img src="/urano-strategy-abstract.png" alt="Abstract strategic resources and advanced energy infrastructure" />
      </section>

      <section className="thesis-section">
        {thesis.map(([title, text]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section className="two-column">
        <div>
          <p className="kicker">How we deploy capital</p>
          <h2>Each investment is structured independently.</h2>
        </div>
        <div>
          <p>
            We deploy capital through flexible, opportunity-specific structures, combining private
            equity ownership, selective venture investments, and deal-by-deal SPVs and syndications.
          </p>
          <p>
            As the platform develops, Urano Kapital is evaluating early equity, structured debt,
            green bonds, and hybrid financing formats that can support ventures across B2B, B2G, and
            B2C ecosystems.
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

      <section className="two-column subtle">
        <div>
          <p className="kicker">Regional anchoring</p>
          <h2>Capital close to where infrastructure is built and adopted.</h2>
        </div>
        <p>
          Urano Kapital anchors global capital in specific regions and markets, partnering locally to
          deploy capital into tangible, system-level technologies. We support advanced energy,
          industrial capabilities, and critical supply chains that strengthen regional ecosystems
          while generating durable returns.
        </p>
      </section>

      <MarketPulse />

      <section className="philosophy">
        <p className="kicker">Our philosophy</p>
        <h2>Thesis-driven. Structure-flexible. Long-term focused.</h2>
        <p>
          We combine dynamic investment structures with ownership in foundational assets, from AI
          infrastructure and advanced energy to strategic resources and next-generation financial
          systems.
        </p>
        <button onClick={() => setPage('home')}>Return to Platform</button>
      </section>
    </main>
  );
}

function Footer({ setPage }) {
  return (
    <footer>
      <button onClick={() => setPage('home')} aria-label="Urano Kapital home">
        <img src="/urano-logo.png" alt="" />
      </button>
      <div>
        <strong>Urano Kapital</strong>
        <p>Deep Tech Investment Platform</p>
      </div>
      <div className="footer-links">
        <a href="https://www.mobileyourlife.com/" target="_blank" rel="noreferrer">
          Mobile Your Life
        </a>
        <a href="https://www.linkedin.com/in/gabrielzanko/" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href="mailto:team@urano.io">team@urano.io</a>
      </div>
    </footer>
  );
}

createRoot(document.getElementById('root')).render(<App />);
