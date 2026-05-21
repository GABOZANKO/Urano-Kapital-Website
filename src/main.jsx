import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const capitalFormats = [
  'Deal-by-deal SPVs and syndications',
  'Private market secondary and pre-IPO opportunities',
  'Proprietary research and direct sourcing',
  'Regional platforms with local partners and institutions'
];

const thesis = [
  ['Dynamic Capital', 'Opportunity-specific structures aligned to ownership, risk, and duration.'],
  ['Radical Technology', 'System-level innovation across AI, energy, infrastructure, and financial rails.'],
  ['Strategic Resources', 'Critical inputs and geographies that strengthen long-term industrial resilience.']
];

const artPanels = [
  {
    src: '/urano-art-energy.webp',
    title: 'Energy transition',
    text: 'Hydrogen, solar, wind, storage, and infrastructure systems that support industrial resilience.'
  },
  {
    src: '/urano-art-glass-warm.webp',
    title: 'Frontier capital',
    text: 'Flexible capital structures for breakthrough science, infrastructure, and strategic markets.'
  },
  {
    src: '/urano-art-glass-blue.webp',
    title: 'Computational rails',
    text: 'AI, quantum computing, decentralized infrastructure, and emerging financial networks.'
  },
  {
    src: '/urano-art-systems.webp',
    title: 'Strategic resources',
    text: 'Critical resources, supply chains, and regional platforms close to where systems are built.'
  }
];

const chartLines = [
  {
    label: 'AI & Compute Infrastructure',
    color: '#ff7a00',
    points: '34,232 106,218 178,204 250,185 322,158 394,126 466,83 538,34'
  },
  {
    label: 'Gold',
    color: '#00328f',
    points: '34,238 106,228 178,216 250,198 322,170 394,142 466,108 538,66'
  },
  {
    label: 'Silver',
    color: '#b9bdc2',
    points: '34,244 106,238 178,228 250,218 322,201 394,181 466,160 538,132'
  },
  {
    label: 'Strategic Minerals & Rare Earths',
    color: '#d4d5d7',
    points: '34,246 106,240 178,234 250,226 322,215 394,200 466,181 538,151'
  }
];

const strategySlides = [
  {
    src: '/urano-art-systems.webp',
    label: 'Strategic Resources',
    text: 'Critical inputs, industrial capacity, and regional supply chains.'
  },
  {
    src: '/urano-art-energy.webp',
    label: 'Advanced Energy',
    text: 'Solar, hydrogen, storage, and infrastructure systems.'
  },
  {
    src: '/urano-art-glass-blue.webp',
    label: 'Computational Frontiers',
    text: 'AI, compute, quantum, and emerging financial rails.'
  },
  {
    src: '/urano-art-glass-violet.webp',
    label: 'Dynamic Capital',
    text: 'Flexible structures for complex technology deployment.'
  }
];

const coreSystemNodes = [
  ['Technology', 'AI, compute infrastructure, semiconductors, and frontier science.'],
  ['Capital', 'Private equity-led strategies, structured capital, venture, and financial architecture.'],
  ['Society', 'Energy, infrastructure, strategic resources, and systems that organize economic activity.']
];

const investmentPhases = [
  {
    phase: 'Phase I',
    title: 'Intelligent Systems & Compute',
    points: ['AI infrastructure & compute', 'Semiconductors & AI chips', 'Capital-efficient technology pillar']
  },
  {
    phase: 'Phase II',
    title: 'Energy & Industrial Deep Tech',
    points: [
      'Advanced nuclear and next-generation fission',
      'Hydrogen, storage, and advanced materials',
      'Long-duration infrastructure exposure'
    ]
  },
  {
    phase: 'Phase III',
    title: 'Strategic Resources & Commodities',
    points: [
      'Gold, silver, copper, and strategic minerals',
      'Critical inputs for AI, energy, and electrification',
      'Structural exposure, not trading'
    ]
  },
  {
    phase: 'Phase IV',
    title: 'Frontier Technologies',
    points: [
      'Intelligent systems and frontier compute',
      'Energy and industrial infrastructure',
      'Capital and financial architecture'
    ]
  }
];

const researchNotes = [
  [
    'Non-imaging optics',
    'A concentrator architecture focused on maximizing captured solar energy, with wider acceptance angles and reduced tracking precision.'
  ],
  [
    'High-temperature receiver design',
    'A ceramic exergy receiver concept using silicon carbide to absorb concentrated radiation and transfer heat through ambient air.'
  ],
  [
    'Solid-state thermal storage',
    'A storage approach based on industrial regenerator principles, designed to extend storage lifespan while reducing cost and operational risk.'
  ]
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
  const goToContact = () => {
    setPage('home');
    window.setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 80);
  };

  return (
    <header className="site-header">
      <button className="brand-button" onClick={() => setPage('home')} aria-label="Urano Kapital home">
        <img src="/urano-logo.webp" alt="" decoding="async" />
        <span>Urano Kapital</span>
      </button>
      <nav aria-label="Main navigation">
        <button className={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>
          Platform
        </button>
        <button className={page === 'strategy' ? 'active' : ''} onClick={() => setPage('strategy')}>
          Strategy
        </button>
        <button onClick={goToContact}>Contact</button>
      </nav>
    </header>
  );
}

function HomePage({ setPage }) {
  return (
    <main>
      <section className="hero">
        <figure className="hero-image">
          <img
            src="/urano-art-glass-warm.webp"
            alt="Abstract color field representing Urano Kapital"
            decoding="async"
            fetchPriority="high"
          />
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
            <a href="#contact">Investment Partnerships</a>
          </div>
        </div>
      </section>

      <section className="intro-grid">
        <div>
          <p className="kicker">Development phase</p>
          <h2>Foundational systems shaping the next technological era.</h2>
        </div>
        <p>
          Urano Kapital is currently in its pre-investment and platform development phase, designing
          a next-generation investment platform that blends venture capital, hedge fund, and private
          equity strategies to back breakthrough technologies with industrial relevance and global
          urgency.
        </p>
      </section>

      <section className="visual-thesis" aria-label="Urano Kapital visual thesis">
        {artPanels.map((panel) => (
          <figure key={panel.src}>
            <img src={panel.src} alt="" loading="lazy" decoding="async" />
            <figcaption>
              <h3>{panel.title}</h3>
              <p>{panel.text}</p>
            </figcaption>
          </figure>
        ))}
      </section>

      <CoreSystemsGraph />
      <InvestmentPhasesGraph />

      <section className="image-statement">
        <img
          src="/urano-art-glass-violet.webp"
          alt="Abstract color field representing capital and technology systems"
          loading="lazy"
          decoding="async"
        />
        <div>
          <p className="kicker">Investment thesis</p>
          <h2>Dynamic Capital × Radical Technology × Strategic Resources</h2>
          <p>
            Urano Kapital operates at the intersection of capital, technology, and geography,
            backing foundational assets that move from research and financial structure into
            physical infrastructure, industrial capacity, and long-term strategic advantage.
          </p>
        </div>
      </section>

      <section className="two-column">
        <div>
          <p className="kicker">How we deploy capital</p>
          <h2>Flexible capital for complex technology and infrastructure investments.</h2>
        </div>
        <div>
          <p>
            We deploy capital through flexible, opportunity-specific structures, combining private
            equity ownership, selective venture investments, and deal-by-deal SPVs and syndications.
          </p>
          <p>
            Rather than forcing capital into fixed mandates, we structure each investment
            independently, aligning ownership, risk, and long-term value from day one.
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
          <p className="kicker">Regional anchoring</p>
          <h2>Capital close to where infrastructure is built and adopted.</h2>
        </div>
        <p>
          Urano Kapital anchors global capital in specific regions and markets, partnering locally
          to deploy capital into tangible, system-level technologies. We invest close to where
          infrastructure is built and adopted, supporting advanced energy, industrial capabilities,
          and critical supply chains that strengthen regional ecosystems while generating durable
          returns.
        </p>
      </section>

      <CapitalFlows />
      <ResearchSection />

      <section className="partner-section">
        <a className="partner-logo" href="https://www.mobileyourlife.com/" target="_blank" rel="noreferrer">
          <img src="/life3-logo.webp" alt="LIFE3 logo" loading="lazy" decoding="async" />
        </a>
        <div>
          <p className="kicker">Partner platform</p>
          <h2>Investment banking and capital formation behind Urano Kapital.</h2>
          <p>
            LIFE3 originates deal flow, structures cross-border transactions, and supports the
            execution of complex technology and infrastructure investments globally.
          </p>
          <a className="text-link" href="https://www.mobileyourlife.com/" target="_blank" rel="noreferrer">
            Visit MobileyourLife
          </a>
        </div>
      </section>

      <FounderSection />
      <ContactSection />
    </main>
  );
}

function CoreSystemsGraph() {
  return (
    <section className="systems-map-section">
      <div className="systems-copy">
        <p className="kicker">Core systems</p>
        <h2>Technology, capital, and society converging into system-level transformation.</h2>
        <p>
          Urano Kapital is designed around the intersection where radical technologies reshape how
          societies produce energy, build infrastructure, coordinate capital, and organize economic
          systems.
        </p>
      </div>
      <div className="systems-map" aria-label="Technology, capital, and society diagram">
        {coreSystemNodes.map(([title, text], index) => (
          <article className={`system-node node-${index + 1}`} key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
        <div className="system-core">
          <strong>Urano Kapital</strong>
          <span>Radical technologies + adaptive capital</span>
        </div>
      </div>
    </section>
  );
}

function InvestmentPhasesGraph() {
  return (
    <section className="phase-section">
      <div className="phase-heading">
        <p className="kicker">Investment phases</p>
        <h2>Four structural forces shaping the next global cycle.</h2>
        <p>
          We invest across AI and deep tech, energy and industrial infrastructure, capital and
          financial architecture, and the strategic resources behind them, using the right instrument
          for the right opportunity.
        </p>
        <a className="text-link" href="/urano-capital-deck-2026.pdf" target="_blank" rel="noreferrer">
          View Urano Kapital deck
        </a>
      </div>
      <div className="phase-diagram">
        <div className="phase-pyramid" aria-hidden="true">
          <span>Artificial Intelligence</span>
          <span>Urano Kapital Thesis</span>
          <span>Energy Infrastructure</span>
          <span>Strategic Resources</span>
        </div>
        <div className="phase-cards">
          {investmentPhases.map((phase) => (
            <article key={phase.phase}>
              <span>{phase.phase}</span>
              <h3>{phase.title}</h3>
              <ul>
                {phase.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CapitalFlows() {
  return (
    <section className="capital-flow-section">
      <div className="capital-flow-copy">
        <p className="kicker">Capital flows</p>
        <h2>Structural capital flows supporting Urano Kapital's thesis.</h2>
        <p>
          Indexed investment trends in AI, compute infrastructure, strategic minerals, and hard
          assets illustrate the system-level markets where Urano Kapital develops research and
          opportunity-specific capital structures.
        </p>
      </div>
      <div className="chart-card" aria-label="Illustrative capital flows chart">
        <svg viewBox="0 0 620 360" role="img" aria-labelledby="chart-title">
          <title id="chart-title">Structural capital flows supporting Urano Kapital's thesis</title>
          <g className="grid-lines">
            {[52, 112, 172, 232].map((y) => (
              <line key={y} x1="34" x2="560" y1={y} y2={y} />
            ))}
          </g>
          <g className="axis-labels">
            <text x="34" y="292">2015</text>
            <text x="178" y="292">2019</text>
            <text x="322" y="292">2022</text>
            <text x="466" y="292">2025</text>
            <text x="538" y="292">2026</text>
            <text x="4" y="55">300</text>
            <text x="4" y="115">225</text>
            <text x="4" y="175">150</text>
            <text x="4" y="235">75</text>
          </g>
          {chartLines.map((line) => (
            <g key={line.label}>
              <polyline points={line.points} fill="none" stroke={line.color} strokeWidth="4" />
              {line.points.split(' ').map((point) => {
                const [cx, cy] = point.split(',');
                return <circle key={`${line.label}-${point}`} cx={cx} cy={cy} r="5" fill={line.color} />;
              })}
            </g>
          ))}
        </svg>
        <div className="chart-legend">
          {chartLines.map((line) => (
            <span key={line.label}>
              <i style={{ background: line.color }} />
              {line.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function StrategyCarousel() {
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % strategySlides.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="strategy-carousel" aria-label="Strategy visual themes">
      <div className="carousel-stage">
        {strategySlides.map((slide, index) => (
          <figure className={index === active ? 'active' : ''} key={slide.src}>
            <img src={slide.src} alt="" loading="lazy" decoding="async" />
            <figcaption>
              <span>{slide.label}</span>
              <p>{slide.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="carousel-copy">
        <p className="kicker">Thesis lens</p>
        <h2>Capital, technology, and geography moving as one system.</h2>
        <div className="carousel-controls" aria-label="Select strategy visual">
          {strategySlides.map((slide, index) => (
            <button
              className={index === active ? 'active' : ''}
              key={slide.label}
              onClick={() => setActive(index)}
              type="button"
            >
              {slide.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResearchSection() {
  return (
    <section className="research-section">
      <div className="research-header">
        <p className="kicker">Research notes</p>
        <h2>Advanced energy research inside the Urano thesis.</h2>
        <p>
          StorEnergy explored how concentrated solar power could become more competitive through
          non-imaging optics, high-temperature receivers, and solid-state thermal storage. The work
          reflects the type of system-level energy infrastructure Urano Kapital studies: deep
          technology with industrial use cases, physical assets, and regional deployment potential.
        </p>
        <a className="text-link" href="/storenergy-research-paper.pdf" target="_blank" rel="noreferrer">
          Read StorEnergy paper
        </a>
      </div>
      <div className="research-notes">
        {researchNotes.map(([title, text]) => (
          <article key={title}>
            <span />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function FounderSection() {
  return (
    <section className="founder-section">
      <figure className="founder-image">
        <img src="/gabriel-zanko.webp" alt="Gabriel Žanko" loading="lazy" decoding="async" />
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

function ContactSection() {
  const [form, setForm] = React.useState({
    firstName: '',
    lastName: '',
    email: '',
    website: '',
    updates: false,
    message: ''
  });

  const updateForm = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const submitForm = (event) => {
    event.preventDefault();
    const body = [
      `Name: ${form.firstName} ${form.lastName}`.trim(),
      `Email: ${form.email}`,
      `Website: ${form.website || 'N/A'}`,
      `News and updates: ${form.updates ? 'Yes' : 'No'}`,
      '',
      form.message || 'I would like to discuss an investment partnership or strategic opportunity.'
    ].join('\n');
    window.location.href = `mailto:team@urano.io?subject=${encodeURIComponent(
      'Urano Kapital partnership inquiry'
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="contact-section" id="contact">
      <div>
        <p className="kicker">Contact</p>
        <h2>
          For investment partnerships, co-investments, or strategic opportunities in deep technology
          and energy infrastructure, please contact our team.
        </h2>
        <div className="contact-actions">
          <a href="mailto:team@urano.io">team@urano.io</a>
          <a href="https://www.linkedin.com/in/gabrielzanko/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
      <form className="contact-form" onSubmit={submitForm}>
        <div className="form-grid">
          <label>
            First Name <span>required</span>
            <input name="firstName" value={form.firstName} onChange={updateForm} required />
          </label>
          <label>
            Last Name <span>required</span>
            <input name="lastName" value={form.lastName} onChange={updateForm} required />
          </label>
        </div>
        <label>
          Email <span>required</span>
          <input name="email" type="email" value={form.email} onChange={updateForm} required />
        </label>
        <label>
          Website
          <input name="website" type="url" placeholder="https://" value={form.website} onChange={updateForm} />
        </label>
        <label>
          Message
          <textarea name="message" rows="5" value={form.message} onChange={updateForm} />
        </label>
        <label className="checkbox-label">
          <input name="updates" type="checkbox" checked={form.updates} onChange={updateForm} />
          <span>Sign up for news and updates</span>
        </label>
        <button type="submit">Send Inquiry</button>
      </form>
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
        <p>
          We invest in radical, system-level technologies that form the backbone of the next economy:
          AI and semiconductor infrastructure, advanced energy and industrial systems, strategic
          resources, and new financial rails that enable decentralized and digital markets.
        </p>
      </section>

      <StrategyCarousel />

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
            Rather than forcing capital into fixed mandates, we structure each investment
            independently, aligning ownership, risk, and long-term value from day one.
          </p>
          <p>
            In practice, this may involve forming dedicated vehicles alongside local partners,
            institutions, or co-investors to anchor capital in strategic projects, for example
            supporting advanced energy or industrial infrastructure initiatives within specific
            regions through aligned ownership and long-term participation.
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
          deploy capital into tangible, system-level technologies. We invest close to where
          infrastructure is built and adopted, supporting advanced energy, industrial capabilities,
          and critical supply chains that strengthen regional ecosystems while generating durable
          returns.
        </p>
      </section>

      <CapitalFlows />

      <section className="philosophy">
        <p className="kicker">Our philosophy</p>
        <h2>Urano Kapital operates at the intersection of capital, technology, and geography.</h2>
        <p>
          We combine dynamic investment structures with ownership in foundational assets, from AI
          infrastructure and advanced energy to strategic resources and next-generation financial
          systems.
        </p>
        <p>
          Our approach is thesis-driven and structure-flexible, enabling us to back unconventional
          opportunities while remaining disciplined, resilient, and long-term focused.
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
        <img src="/urano-logo.webp" alt="" loading="lazy" decoding="async" />
      </button>
      <div>
        <strong>Urano Kapital</strong>
        <p>Deep Tech Investment Platform</p>
      </div>
      <div className="footer-links">
        <a href="https://www.mobileyourlife.com/" target="_blank" rel="noreferrer">
          MobileyourLife
        </a>
        <a href="https://www.linkedin.com/in/gabrielzanko/" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href="#contact">Contact</a>
      </div>
    </footer>
  );
}

createRoot(document.getElementById('root')).render(<App />);
