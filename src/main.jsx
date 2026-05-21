import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const investmentPhases = [
  {
    phase: 'Phase I', timing: 'Active now', accent: 'purple',
    title: 'Intelligent Systems & Compute',
    body: 'AI infrastructure and semiconductor exposure — the capital-efficient, high-velocity entry point with immediate structural tailwinds from AI adoption across every industry.',
    tags: ['AI infrastructure', 'Semiconductors', 'AI chips', 'Rare earth inputs']
  },
  {
    phase: 'Phase II', timing: 'Near-term', accent: 'orange',
    title: 'Energy & Industrial Deep Tech',
    body: 'Advanced nuclear, next-generation fission, and hydrogen infrastructure. The energy systems that will power AI data centers, industrial transition, and the electrification of everything.',
    tags: ['Advanced nuclear', 'Green hydrogen', 'Energy storage', 'Industrial materials']
  },
  {
    phase: 'Phase III', timing: 'Long-term', accent: 'neutral',
    title: 'Strategic Resources & Commodities',
    body: 'Gold, silver, copper, rare earths, and critical minerals — the physical supply chains underpinning AI grids and global industrial transition. Long-term structural positioning, not trading.',
    tags: ['Gold & silver', 'Copper', 'Rare earths', 'AI chip minerals']
  },
  {
    phase: 'Phase IV', timing: 'Horizon', accent: 'purple',
    title: 'Frontier Technologies',
    body: 'The intersection of intelligent systems, energy infrastructure, capital architecture, and frontier compute. Technologies that define the next global economic cycle.',
    tags: ['New economic models', 'Decentralized infra', 'Frontier compute', 'Capital architecture']
  }
];

const instruments = [
  { name: 'Private equity', desc: 'Primary vehicle', tier: 'primary' },
  { name: 'Deal-by-deal SPVs', desc: 'Project-specific', tier: 'primary' },
  { name: 'Venture capital', desc: 'Selective early-stage', tier: 'secondary' },
  { name: 'Structured deals', desc: 'Debt & hybrid', tier: 'secondary' },
  { name: 'Green financing', desc: 'Energy & infrastructure', tier: 'tertiary' },
  { name: 'Pre-IPO & secondaries', desc: 'Private markets', tier: 'tertiary' },
  { name: 'Digital assets', desc: 'Where appropriate', tier: 'tertiary' },
];

const presenceList = [
  { flag: '🇭🇷', city: 'Zagreb', role: 'EU Operating Base' },
  { flag: '🇩🇰', city: 'Copenhagen', role: 'Hub' },
  { flag: '🇩🇪', city: 'Frankfurt', role: 'Capital Network' },
  { flag: '🇬🇧', city: 'London', role: 'Capital Network' },
  { flag: '🇲🇨', city: 'Monaco', role: 'Capital Network' },
  { flag: '🇮🇹', city: 'Milan', role: 'Capital Network' },
  { flag: '🇨🇭', city: 'Zurich', role: 'Next Hub' },
];

const chartData = [
  { label: 'AI & Compute Infrastructure', color: '#EA580C', points: '40,230 110,210 185,185 260,155 335,115 410,70 485,20' },
  { label: 'Gold', color: '#4F46E5', points: '40,238 110,222 185,202 260,175 335,142 410,105 485,62' },
  { label: 'Silver', color: '#888780', points: '40,244 110,232 185,218 260,200 335,176 410,150 485,118' },
  { label: 'Strategic Minerals & Rare Earths', color: '#B4B2A9', points: '40,247 110,238 185,228 260,214 335,196 410,174 485,145' },
];

const carouselSlides = [
  { src: '/urano-abstract-5.jpg', label: 'Dynamic capital', desc: 'Opportunity-specific structures aligned to ownership, risk, and long-term duration.' },
  { src: '/urano-art-energy.webp', label: 'Energy transition', desc: 'Advanced nuclear, hydrogen, storage, and industrial infrastructure for the next era.' },
  { src: '/urano-abstract-3.jpg', label: 'Radical technology', desc: 'AI, compute, quantum, and frontier sciences at the system level.' },
  { src: '/urano-abstract-4.jpg', label: 'Strategic resources', desc: 'Critical minerals, rare earths, and the physical supply chains powering it all.' },
  { src: '/urano-abstract-1.jpg', label: 'Frontier systems', desc: 'Technologies at the intersection of capital, science, and global transformation.' },
];

const focusAreas = [
  { icon: '⚡', label: 'Green Energy Transition', desc: 'Hydrogen, solar, wind, and next-generation energy systems' },
  { icon: '🤖', label: 'AI & Frontier Compute', desc: 'AI/AGI, quantum computing, and computational frontiers' },
  { icon: '🔬', label: 'Deep Science', desc: 'Space exploration, advanced materials, and frontier sciences' },
  { icon: '🔗', label: 'Decentralized Infrastructure', desc: 'Web3, digital assets, and emerging financial rails' },
  { icon: '⛏️', label: 'Natural Resources', desc: 'Innovative extraction, rare earths, and strategic minerals' },
  { icon: '💹', label: 'Financial Architecture', desc: 'Multi-stage capital: equity, debt, green bonds, and hybrid financing' },
];


function VennSection() {
  return (
    <section className="venn-section">
      <div className="venn-inner">
        <div className="venn-left">
          <div className="section-eyebrow"><span className="eyebrow-line" /><span>Thesis intersection</span></div>
          <h2>Dynamic Capital × Radical Technology × <em>Strategic Resources</em></h2>
          <p>Urano Kapital exists at the intersection of three structural forces. Our edge lies where cutting-edge science meets scalable market potential — and where long-duration capital meets system-level transformation.</p>
          <div className="venn-formula">
            <span>Dynamic Capital</span>
            <span className="venn-times">×</span>
            <span>Radical Technology</span>
            <span className="venn-times">×</span>
            <span>Strategic Resources</span>
          </div>
        </div>
        <div className="venn-diagram">
          <svg viewBox="0 0 460 400" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="gradOrange" cx="45%" cy="40%" r="55%">
                <stop offset="0%" stopColor="#FB923C" stopOpacity="0.7"/>
                <stop offset="100%" stopColor="#EA580C" stopOpacity="0.15"/>
              </radialGradient>
              <radialGradient id="gradBlue" cx="55%" cy="40%" r="55%">
                <stop offset="0%" stopColor="#818CF8" stopOpacity="0.6"/>
                <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.12"/>
              </radialGradient>
              <radialGradient id="gradWhite" cx="50%" cy="40%" r="55%">
                <stop offset="0%" stopColor="#F0F0F8" stopOpacity="0.85"/>
                <stop offset="100%" stopColor="#E8E8F4" stopOpacity="0.2"/>
              </radialGradient>
            </defs>
            {/* Label above */}
            <text x="16" y="26" fontFamily="'DM Mono', monospace" fontSize="10" fontWeight="500" fill="#8888A0" letterSpacing="2">URANO KAPITAL</text>
            {/* Three circles — matching presentation style */}
            {/* Top: Dynamic Capital (orange) */}
            <circle cx="230" cy="148" r="118" fill="url(#gradOrange)" stroke="#EA580C" strokeWidth="1.5"/>
            {/* Bottom-left: Strategic Resources (white/light) */}
            <circle cx="168" cy="252" r="118" fill="url(#gradWhite)" stroke="#C8C8E0" strokeWidth="1.5"/>
            {/* Bottom-right: Radical Technologies (blue) */}
            <circle cx="292" cy="252" r="118" fill="url(#gradBlue)" stroke="#4F46E5" strokeWidth="1.5"/>
            {/* Labels */}
            <text x="230" y="72" fontFamily="'DM Sans', sans-serif" fontSize="14" fontWeight="600" fill="#0F0E17" textAnchor="middle">Dynamic</text>
            <text x="230" y="90" fontFamily="'DM Sans', sans-serif" fontSize="14" fontWeight="600" fill="#0F0E17" textAnchor="middle">Capital</text>
            <text x="100" y="318" fontFamily="'DM Sans', sans-serif" fontSize="13" fontWeight="600" fill="#0F0E17" textAnchor="middle">Strategic</text>
            <text x="100" y="334" fontFamily="'DM Sans', sans-serif" fontSize="13" fontWeight="600" fill="#0F0E17" textAnchor="middle">Resources</text>
            <text x="358" y="318" fontFamily="'DM Sans', sans-serif" fontSize="13" fontWeight="600" fill="#0F0E17" textAnchor="middle">Radical</text>
            <text x="358" y="334" fontFamily="'DM Sans', sans-serif" fontSize="13" fontWeight="600" fill="#0F0E17" textAnchor="middle">Technologies</text>
            {/* Center intersection — Urano Kapital */}
            <ellipse cx="230" cy="222" rx="48" ry="42" fill="rgba(30,20,80,0.82)"/>
            <text x="230" y="216" fontFamily="'DM Sans', sans-serif" fontSize="12" fontWeight="700" fill="#ffffff" textAnchor="middle">URANO</text>
            <text x="230" y="232" fontFamily="'DM Sans', sans-serif" fontSize="12" fontWeight="700" fill="#ffffff" textAnchor="middle">KAPITAL</text>
          </svg>
        </div>
      </div>
    </section>
  );
}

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
      <SiteHeader page={page} setPage={setPage} />
      {page === 'strategy' ? <StrategyPage setPage={setPage} /> : <HomePage setPage={setPage} />}
      <SiteFooter setPage={setPage} />
    </div>
  );
}

function SiteHeader({ page, setPage }) {
  const goContact = () => {
    setPage('home');
    setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 80);
  };
  return (
    <header className="site-header">
      <button className="brand-btn" onClick={() => setPage('home')} aria-label="Urano Kapital home">
        <img src="/urano-logo.webp" alt="Urano Kapital" />
        <span>Urano Kapital</span>
      </button>
      <nav aria-label="Main navigation">
        <button className={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>Platform</button>
        <button className={page === 'strategy' ? 'active' : ''} onClick={() => setPage('strategy')}>Strategy</button>
        <button onClick={goContact} className="nav-cta">Contact</button>
      </nav>
    </header>
  );
}

function HomePage({ setPage }) {
  return (
    <main>
      <HeroSection setPage={setPage} />
      <CredBar />
      <CarouselSection />
      <ThesisSection />
      <VennSection />
      <StatsSection />
      <FocusAreasSection />
      <PhasesSection />
      <ApproachSection />
      <CapitalFlowSection />
      <FounderSection />
      <EcosystemSection />
      <StructureSection />
      <ContactSection />
    </main>
  );
}

function HeroSection({ setPage }) {
  return (
    <section className="hero-section">
      <div className="hero-left">
        <p className="eyebrow"><span className="eyebrow-line" />Deep Tech Investment Platform · EU-Based · Strategic Development Phase</p>
        <h1>Capital structured for <em>system-level</em> transformation</h1>
        <p className="lead">
          Urano Kapital is a global investment platform building a family of funds across deep tech, advanced energy,
          and strategic resources — backing bold technologies driving industrial progress and societal impact.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => setPage('strategy')}>View strategy →</button>
          <a className="btn-ghost" href="#contact">Talk to us</a>
        </div>
      </div>
      <div className="hero-stats-panel">
        <p className="panel-label">Platform track record</p>
        <div className="stat-row">
          <div className="stat-num">8<span>+</span></div>
          <div className="stat-desc">Years operating across global deep tech investment and advisory</div>
        </div>
        <div className="stat-row">
          <div className="stat-num"><span>$</span>30<span>M+</span></div>
          <div className="stat-desc">Raised for technology and infrastructure projects through LIFE3</div>
        </div>
        <div className="stat-row last">
          <div className="stat-num"><span>$</span>100<span>M+</span></div>
          <div className="stat-desc">Structured across AI, energy, and critical resource ventures globally</div>
        </div>
      </div>
    </section>
  );
}

function CredBar() {
  return (
    <div className="cred-bar">
      <div className="cred-inner">
        {[
          ['EU Jurisdiction', 'Croatia / Zagreb'],
          ['House of Fenix', 'Fund Manager'],
          ['LIFE3', 'Investment Banking Platform'],
          ['WEF Davos · LEAP · Techstars', 'Speaking & Mentoring'],
          ['', 'Europe · Middle East · Asia · Americas'],
        ].map(([strong, rest], i) => (
          <React.Fragment key={i}>
            <div className="cred-item">
              <span className="cred-dot" />
              <span className="cred-text">{strong && <strong>{strong}</strong>}{strong ? ' · ' : ''}{rest}</span>
            </div>
            {i < 4 && <span className="cred-div" />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function CarouselSection() {
  const [active, setActive] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % carouselSlides.length), 5000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="carousel-section">
      <div className="carousel-stage">
        {carouselSlides.map((s, i) => (
          <figure key={i} className={`carousel-figure ${i === active ? 'active' : ''}`}>
            <img src={s.src} alt={s.label} decoding="async" />
            <figcaption>
              <span>{s.label}</span>
              <p>{s.desc}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="carousel-nav">
        <div className="carousel-copy">
          <p className="eyebrow-sm">Dynamic Capital × Radical Technology × Strategic Resources</p>
          <h2>Investing at the intersection of the forces shaping the next global cycle.</h2>
          <p>Urano Kapital blends Venture Capital, Hedge Fund, and Private Equity strategies — backing breakthrough innovations where cutting-edge science meets scalable market potential.</p>
        </div>
        <div className="carousel-dots">
          {carouselSlides.map((s, i) => (
            <button key={i} className={`carousel-dot-btn ${i === active ? 'active' : ''}`} onClick={() => setActive(i)}>
              <span className="dot-label">{s.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ThesisSection() {
  return (
    <section className="section" id="thesis">
      <div className="section-header">
        <div className="section-eyebrow"><span className="eyebrow-line" /><span>Investment thesis</span></div>
        <h2>Three structural forces.<br /><em>One coherent thesis.</em></h2>
        <p className="section-sub">We identify and back technologies at the intersection of intelligent systems, energy infrastructure, and the physical resources that power them both — without being asset-class constrained.</p>
      </div>
      <div className="thesis-grid">
        <div className="thesis-card">
          <div className="thesis-num">01</div>
          <div className="thesis-icon purple">⚡</div>
          <h3>Intelligent systems & compute</h3>
          <p>AI infrastructure, semiconductor supply chains, and compute hardware — the capital-efficient foundation of the next industrial era.</p>
          <div className="tag-row">
            <span className="tag purple">AI infrastructure</span>
            <span className="tag purple">Semiconductors</span>
            <span className="tag purple">AI chips</span>
          </div>
        </div>
        <div className="thesis-card">
          <div className="thesis-num">02</div>
          <div className="thesis-icon orange">☢</div>
          <h3>Energy & industrial deep tech</h3>
          <p>Advanced nuclear fission, green hydrogen, and energy storage. Long-duration, capital-intensive technologies with system-level impact.</p>
          <div className="tag-row">
            <span className="tag orange">Advanced nuclear</span>
            <span className="tag orange">Green hydrogen</span>
            <span className="tag orange">Energy storage</span>
          </div>
        </div>
        <div className="thesis-card">
          <div className="thesis-num">03</div>
          <div className="thesis-icon dark">◈</div>
          <h3>Strategic resources & commodities</h3>
          <p>Gold, silver, copper, rare earths, and critical minerals — the physical backbone of AI grids, electrification, and industrial transition.</p>
          <div className="tag-row">
            <span className="tag neutral">Gold & silver</span>
            <span className="tag neutral">Rare earths</span>
            <span className="tag neutral">Critical minerals</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <div className="stats-band">
      {[
        { num: '8+', label: 'Years of platform operations' },
        { num: '$30M+', label: 'Capital raised via LIFE3' },
        { num: '$100M+', label: 'Structured across global ventures' },
        { num: '4', label: 'Investment phases' },
        { num: '6+', label: 'Core focus areas' },
      ].map(({ num, label }) => (
        <div className="stats-item" key={label}>
          <div className="stats-num">{num}</div>
          <div className="stats-label">{label}</div>
        </div>
      ))}
    </div>
  );
}

function FocusAreasSection() {
  return (
    <section className="section focus-section" id="focus">
      <div className="section-header">
        <div className="section-eyebrow"><span className="eyebrow-line" /><span>Core focus areas</span></div>
        <h2>Where we invest.</h2>
        <p className="section-sub">Urano Kapital targets breakthrough innovation at the intersection of global urgency and scalable market potential — from energy and AI to space exploration and decentralized infrastructure.</p>
      </div>
      <div className="focus-grid">
        {focusAreas.map(({ icon, label, desc }) => (
          <div className="focus-card" key={label}>
            <div className="focus-icon">{icon}</div>
            <h3>{label}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PhasesSection() {
  return (
    <section className="section phases-section" id="phases">
      <div className="section-header">
        <div className="section-eyebrow"><span className="eyebrow-line" /><span>Investment phases</span></div>
        <h2>A sequenced, <em>deliberate</em> deployment.</h2>
        <p className="section-sub">Capital deployed across four phases — from near-term compute and AI exposure to long-horizon frontier technologies, each building on the last.</p>
      </div>
      <div className="phases-grid">
        {investmentPhases.map(({ phase, timing, accent, title, body, tags }) => (
          <div className={`phase-card phase-${accent}`} key={phase}>
            <div className="phase-header">
              <span className={`phase-badge ${accent}`}>{phase} · {timing}</span>
            </div>
            <h3>{title}</h3>
            <p>{body}</p>
            <div className="phase-divider" />
            <p className="focus-label">Focus areas</p>
            <div className="tag-row">
              {tags.map(t => <span className={`tag ${accent}`} key={t}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ApproachSection() {
  return (
    <section className="section approach-section" id="approach">
      <div className="approach-left">
        <div className="section-eyebrow"><span className="eyebrow-line" /><span>Capital approach</span></div>
        <h2>Asset-class agnostic.<br /><em>Opportunity-specific.</em></h2>
        <p>Urano Kapital deploys capital pragmatically — primarily through private equity, but without dogma. We use the right instrument for each opportunity: structured debt, venture, digital assets, green bonds, or hybrid financing.</p>
        <blockquote>"We are not tied to a single asset class — we use the right instrument for the right opportunity."</blockquote>
        <p>Our capital strategy is multi-stage and flexible — supporting high-impact ventures across B2B, B2G, and B2C ecosystems. We collaborate with top researchers, innovation centers, visionary founders, and strategic Limited Partners globally.</p>
      </div>
      <div className="approach-right">
        <p className="instruments-label">Capital instruments</p>
        <div className="instruments-list">
          {instruments.map(({ name, desc, tier }) => (
            <div className="instrument-row" key={name}>
              <span className={`instrument-dot ${tier}`} />
              <span className="instrument-name">{name}</span>
              <span className="instrument-desc">{desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CapitalFlowSection() {
  const years = ['2015','2016','2017','2018','2019','2020','2021','2022','2023','2024','2025','2026'];
  return (
    <section className="capital-section">
      <div className="capital-inner">
        <div className="capital-copy">
          <div className="section-eyebrow"><span className="eyebrow-line" /><span>Structural tailwinds</span></div>
          <h2>Converging capital flows supporting the thesis.</h2>
          <p>AI & compute infrastructure is experiencing exponential investment growth, while gold, silver, and strategic minerals are seeing sustained structural demand — together forming the backbone of the Urano Kapital thesis.</p>
          <div className="chart-legend">
            {chartData.map(({ label, color }) => (
              <div className="legend-item" key={label}>
                <span className="legend-dot" style={{ background: color }} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="chart-wrap">
          <svg viewBox="0 0 540 270" xmlns="http://www.w3.org/2000/svg">
            {[0,75,150,225].map(y => <line key={y} x1="34" y1={y+10} x2="510" y2={y+10} stroke="#E8E6E0" strokeWidth="0.5" />)}
            {chartData.map(({ color, points }) => (
              <polyline key={color} points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            ))}
            {years.map((y, i) => (
              <text key={y} x={40 + i*(470/11)} y="268" textAnchor="middle" style={{fontSize:'9px',fill:'#888780',fontFamily:'monospace'}}>{y}</text>
            ))}
            {['300','200','100','0'].map((v, i) => (
              <text key={v} x="28" y={20+i*75} textAnchor="end" style={{fontSize:'9px',fill:'#888780',fontFamily:'monospace'}}>€{v}Bn</text>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}

function FounderSection() {
  return (
    <section className="founder-section" id="team">
      <div className="founder-image">
        <img src="/gabriel-zanko.webp" alt="Gabriel Žanko" loading="lazy" decoding="async" style={{objectPosition:'center 15%'}} />
      </div>
      <div className="founder-copy">
        <div className="section-eyebrow"><span className="eyebrow-line" /><span>Leadership</span></div>
        <h2>Gabriel Žanko</h2>
        <p className="founder-title">General Partner, Urano Kapital · CEO, LIFE3 · Founder, House of Fenix</p>
        <p>Gabriel brings over 20 years of experience across finance, telecommunications, and deep technology — spanning PwC, Nokia, and Nokia Siemens. Born and raised in Venezuela, he developed early expertise in finance, audit, and complex systems in fast-moving environments. Bitcoin investor since 2013.</p>
        <p>Through LIFE3, he has structured and raised over $30M for global technology and infrastructure ventures, with $100M+ structured across AI, energy, and strategic resources across Europe, the Middle East, Asia, and the Americas. Speaker at WEF Davos, LEAP Saudi Arabia, and Hong Kong Blockchain Week. Mentor at Techstars and Startup World Cup.</p>
        <div className="founder-credentials">
          {[
            ['$30M+', 'Raised for technology and infrastructure projects globally'],
            ['$100M+', 'Structured across AI, energy, and financial infrastructure'],
            ['8 years', 'Operating and building the Urano Kapital platform'],
            ['WEF · LEAP · HK Blockchain Week', 'Speaker & mentor globally'],
            ['PwC · Nokia · Nokia Siemens', 'Early career background'],
            ['Bitcoin since 2013', 'Early adopter & digital asset experience'],
          ].map(([strong, rest]) => (
            <div className="cred-row" key={strong}>
              <div className="cred-tag">{strong}</div>
              <div className="cred-rest">{rest}</div>
            </div>
          ))}
        </div>
        <div className="founder-links">
          <a className="btn-ghost-sm" href="https://www.linkedin.com/in/gabrielzanko/" target="_blank" rel="noreferrer">LinkedIn →</a>
          <a className="btn-ghost-sm" href="https://linktr.ee/gabrielzanko" target="_blank" rel="noreferrer">Linktree →</a>
        </div>
      </div>
    </section>
  );
}

function EcosystemSection() {
  return (
    <section className="section ecosystem-section" id="ecosystem">
      <div className="section-header">
        <div className="section-eyebrow"><span className="eyebrow-line" /><span>The ecosystem</span></div>
        <h2>Three platforms.<br /><em>One interconnected vision.</em></h2>
        <p className="section-sub">Urano Kapital operates within the House of Fenix ecosystem — a set of complementary platforms spanning investment banking, deep tech capital, and Bitcoin-native civic finance infrastructure.</p>
      </div>
      <div className="ecosystem-grid">

        <div className="eco-card primary-eco">
          <a href="https://urano.io" target="_blank" rel="noreferrer" className="eco-logo-wrap eco-logo-link">
            <img src="/urano-logo.webp" alt="Urano Kapital" className="eco-logo" />
          </a>
          <div className="eco-badge current">Current platform</div>
          <h3>Urano Kapital</h3>
          <p className="eco-url">urano.io</p>
          <p>Global deep tech investment platform building a family of funds across AI, advanced energy, and strategic resources. Blends Venture Capital, Hedge Fund, and Private Equity strategies for system-level transformation.</p>
          <div className="tag-row">
            <span className="tag purple">Deep Tech</span>
            <span className="tag purple">Energy</span>
            <span className="tag purple">AI</span>
            <span className="tag purple">Resources</span>
          </div>
          <a className="eco-link" href="https://urano.io" target="_blank" rel="noreferrer">urano.io →</a>
        </div>

        <div className="eco-card">
          <a href="https://www.mobileyourlife.com/" target="_blank" rel="noreferrer" className="eco-logo-wrap dark eco-logo-link">
            <img src="/life3-logo.webp" alt="LIFE3" className="eco-logo" />
          </a>
          <div className="eco-badge partner">Investment banking arm</div>
          <h3><a href="https://www.mobileyourlife.com/" target="_blank" rel="noreferrer" className="eco-title-link">LIFE3</a></h3>
          <p className="eco-url">mobileyourlife.com</p>
          <p>Global technology capital and strategic finance platform operating across Asia, the Middle East, Europe, and Latin America. Structures capital, enables liquidity, and supports international expansion for high-impact ventures.</p>
          <div className="tag-row">
            <span className="tag neutral">Capital formation</span>
            <span className="tag neutral">Secondary liquidity</span>
            <span className="tag neutral">Advisory</span>
          </div>
          <a className="eco-link" href="https://www.mobileyourlife.com/" target="_blank" rel="noreferrer">mobileyourlife.com →</a>
        </div>

        <div className="eco-card">
          <a href="https://www.fenixprotocol.com/" target="_blank" rel="noreferrer" className="eco-logo-wrap fenix-bg eco-logo-link">
            <img src="/fenix-logo.svg" alt="Fenix Protocol" className="eco-logo fenix-img" />
          </a>
          <div className="eco-badge partner">Frontier infrastructure</div>
          <h3><a href="https://www.fenixprotocol.com/" target="_blank" rel="noreferrer" className="eco-title-link">Fenix Protocol</a></h3>
          <p className="eco-url">fenixprotocol.com</p>
          <p>Bitcoin-native institutional layer for tokenized city assets, EUR-backed settlement, regional funds, and civic transformation. Live on Bitcoin mainnet with 5 Clarity contracts and 189 tests passing.</p>
          <div className="tag-row">
            <span className="tag orange">Bitcoin mainnet</span>
            <span className="tag orange">Civic finance</span>
            <span className="tag orange">RWA</span>
          </div>
          <a className="eco-link" href="https://www.fenixprotocol.com/" target="_blank" rel="noreferrer">fenixprotocol.com →</a>
        </div>

      </div>
    </section>
  );
}

function StructureSection() {
  return (
    <section className="section structure-section" id="structure">
      <div className="section-header">
        <div className="section-eyebrow"><span className="eyebrow-line" /><span>Legal & operating structure</span></div>
        <h2>EU-based. <em>Globally structured.</em></h2>
        <p className="section-sub">Urano Kapital operates from a regulated European foundation, with fund vehicles and jurisdictions that expand as the platform scales.</p>
      </div>
      <div className="structure-grid">
        <div className="struct-card purple-top">
          <a href="https://www.fenixprotocol.com/" target="_blank" rel="noreferrer" className="struct-logo struct-logo-link fenix-bg-struct">
            <img src="/fenix-logo.svg" alt="House of Fenix" style={{width:'100%',height:'100%',objectFit:'contain'}} />
          </a>
          <p className="struct-entity">Fund manager</p>
          <h3>House of Fenix</h3>
          <p>EU-based umbrella platform managing Urano Kapital. Oversees fund strategy, LP relationships, and compliance. Jurisdiction: Zagreb, Croatia.</p>
        </div>
        <div className="struct-card orange-top">
          <div className="struct-logo urano-badge">UK</div>
          <p className="struct-entity">Investment platform</p>
          <h3>Urano Kapital</h3>
          <p>Croatia-EU based investment strategy and fund platform. Issues SPVs per project. Raises dedicated vehicles by sector (e.g. Energy Fund, AI Fund).</p>
        </div>
        <div className="struct-card gray-top">
          <a href="https://www.mobileyourlife.com/" target="_blank" rel="noreferrer" className="struct-logo dark-bg struct-logo-link">
            <img src="/life3-logo.webp" alt="LIFE3" />
          </a>
          <p className="struct-entity">Investment banking</p>
          <h3>LIFE3</h3>
          <p>Global deep tech investment banking arm. Originates deals, structures capital, and raises from LPs. Operating globally via <a href="https://www.mobileyourlife.com/" target="_blank" rel="noreferrer" className="inline-link">mobileyourlife.com</a>.</p>
        </div>
      </div>
      <div className="presence-section">
        <p className="instruments-label">Global presence</p>
        <div className="presence-list">
          {presenceList.map(({ flag, city, role }) => (
            <div className="presence-pill" key={city}>
              <span className="presence-flag">{flag}</span>
              <span><strong>{city}</strong> · {role}</span>
            </div>
          ))}
          <div className="presence-pill">
            <span className="presence-flag">🌍</span>
            <span>Middle East · Asia · Americas</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = React.useState({ firstName:'', lastName:'', email:'', website:'', message:'', updates:false });
  const update = e => {
    const { name, value, checked, type } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };
  const submit = e => {
    e.preventDefault();
    const body = [`Name: ${form.firstName} ${form.lastName}`.trim(), `Email: ${form.email}`, `Website: ${form.website || 'N/A'}`, `Updates: ${form.updates ? 'Yes' : 'No'}`, '', form.message || 'I would like to discuss an investment partnership.'].join('\n');
    window.location.href = `mailto:team@urano.io?subject=${encodeURIComponent('Urano Kapital — partnership inquiry')}&body=${encodeURIComponent(body)}`;
  };
  return (
    <section className="contact-section" id="contact">
      <div className="contact-left">
        <p className="eyebrow-light"><span className="eyebrow-line light" />Get in touch</p>
        <h2>Ready to explore<br /><em>the opportunity?</em></h2>
        <p>Whether you are an LP, a founder building in deep tech, energy or frontier sciences, or a co-investor — we want to hear from you.</p>
        <p>For investment partnerships, co-investments, or strategic opportunities in deep technology and energy infrastructure, please contact our team.</p>
        <div className="contact-links">
          <a href="mailto:team@urano.io">team@urano.io</a>
          <a href="https://www.linkedin.com/in/gabrielzanko/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <div className="form-row">
          <label>First name <span>required</span><input name="firstName" value={form.firstName} onChange={update} required /></label>
          <label>Last name <span>required</span><input name="lastName" value={form.lastName} onChange={update} required /></label>
        </div>
        <label>Email <span>required</span><input name="email" type="email" value={form.email} onChange={update} required /></label>
        <label>Website <input name="website" type="url" placeholder="https://" value={form.website} onChange={update} /></label>
        <label>Message <textarea name="message" rows="4" value={form.message} onChange={update} /></label>
        <label className="checkbox-row"><input name="updates" type="checkbox" checked={form.updates} onChange={update} /><span>Sign up for news and updates</span></label>
        <button type="submit" className="btn-submit">Send inquiry</button>
      </form>
    </section>
  );
}

function StrategyPage({ setPage }) {
  return (
    <main>
      <section className="strategy-hero">
        <p className="eyebrow"><span className="eyebrow-line" />Investment strategy</p>
        <h1>Dynamic Capital × Radical Technology × Strategic Resources</h1>
        <p className="lead">Urano Kapital invests in the foundational systems shaping the next technological era — deep technology, advanced energy, and strategic resources.</p>
        <p>We invest in radical, system-level technologies that form the backbone of the next economy: AI and semiconductor infrastructure, advanced energy and industrial systems, strategic resources, and new financial rails enabling decentralized and digital markets.</p>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-eyebrow"><span className="eyebrow-line" /><span>Core systems</span></div>
          <h2>Four domains. <em>One platform.</em></h2>
        </div>
        <div className="core-systems">
          {[
            ['Artificial intelligence & compute infrastructure', 'Semiconductors, AI chips, data center infrastructure, and the hardware powering the intelligence layer of every industry.'],
            ['Advanced energy & industrial systems', 'Next-generation nuclear, green hydrogen, energy storage, and industrial deep tech enabling the physical infrastructure of the energy transition.'],
            ['Critical resources & strategic supply chains', 'Gold, silver, copper, rare earths, and the minerals critical to AI chips, EV batteries, and global energy systems.'],
            ['Emerging financial infrastructure', 'Decentralized protocols, digital asset infrastructure, and new financial rails that enable programmable ownership and global capital coordination.'],
          ].map(([title, body]) => (
            <div className="core-row" key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="strategy-divider" />
      <section className="section">
        <div className="section-header">
          <div className="section-eyebrow"><span className="eyebrow-line" /><span>Investment phases</span></div>
          <h2>A four-phase framework.</h2>
        </div>
        <div className="phases-grid">
          {investmentPhases.map(({ phase, timing, accent, title, body, tags }) => (
            <div className={`phase-card phase-${accent}`} key={phase}>
              <div className="phase-header"><span className={`phase-badge ${accent}`}>{phase} · {timing}</span></div>
              <h3>{title}</h3>
              <p>{body}</p>
              <div className="phase-divider" />
              <p className="focus-label">Focus areas</p>
              <div className="tag-row">{tags.map(t => <span className={`tag ${accent}`} key={t}>{t}</span>)}</div>
            </div>
          ))}
        </div>
      </section>
      <div className="strategy-divider" />
      <section className="section approach-section">
        <div className="approach-left">
          <div className="section-eyebrow"><span className="eyebrow-line" /><span>How we deploy capital</span></div>
          <h2>Each investment structured <em>independently.</em></h2>
          <p>We deploy capital through flexible, opportunity-specific structures — combining private equity ownership, selective venture investments, and deal-by-deal SPVs and syndications.</p>
          <blockquote>"Rather than forcing capital into fixed mandates, we structure each investment independently, aligning ownership, risk, and long-term value from day one."</blockquote>
          <p>Our capital strategy is multi-stage and flexible — early equity, debt instruments, green bonds, and hybrid financing — supporting high-impact ventures across B2B, B2G, and B2C ecosystems.</p>
        </div>
        <div className="approach-right">
          <p className="instruments-label">Capital instruments</p>
          <div className="instruments-list">
            {instruments.map(({ name, desc, tier }) => (
              <div className="instrument-row" key={name}>
                <span className={`instrument-dot ${tier}`} />
                <span className="instrument-name">{name}</span>
                <span className="instrument-desc">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="strategy-divider subtle" />
      <section className="section philosophy-section">
        <div className="section-eyebrow"><span className="eyebrow-line" /><span>Our philosophy</span></div>
        <h2>At the intersection of capital,<br /><em>technology, and geography.</em></h2>
        <div className="philosophy-cols">
          <p>We combine dynamic investment structures with ownership in foundational assets — from AI infrastructure and advanced energy to strategic resources and next-generation financial systems. Our approach is thesis-driven and structure-flexible, enabling us to back unconventional opportunities while remaining disciplined, resilient, and long-term focused.</p>
          <p>As a research-driven firm, we build strong partnerships with global scientific hubs, visionary founders, and strategic Limited Partners. Our global view is shaped by scientific breakthroughs and geopolitical dynamics — across Europe, the Middle East, Asia, and the Americas.</p>
        </div>
        <button className="btn-primary" onClick={() => setPage('home')} style={{marginTop:'2.5rem'}}>Return to platform →</button>
      </section>
    </main>
  );
}

function SiteFooter({ setPage }) {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <button onClick={() => setPage('home')} aria-label="Urano Kapital home" className="footer-logo-btn">
          <img src="/urano-logo.webp" alt="Urano Kapital" />
        </button>
        <div>
          <strong>Urano Kapital</strong>
          <p>Deep Tech Investment Platform · House of Fenix · EU</p>
        </div>
      </div>
      <div className="footer-links">
        <button onClick={() => setPage('strategy')}>Strategy</button>
        <button onClick={() => setPage('home')}>Platform</button>
        <a href="https://www.mobileyourlife.com/" target="_blank" rel="noreferrer">LIFE3</a>
        <a href="https://www.fenixprotocol.com/" target="_blank" rel="noreferrer">Fenix Protocol</a>
        <a href="mailto:team@urano.io">Contact</a>
        <a href="https://www.linkedin.com/in/gabrielzanko/" target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
      <p className="footer-legal">EU-based (Croatia) · Managed by House of Fenix · For qualified investors only. Not an offer to sell securities.</p>
    </footer>
  );
}

createRoot(document.getElementById('root')).render(<App />);
