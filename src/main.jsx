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
];

const chartData = [
  { label: 'AI & Compute Infrastructure', color: '#EA580C', points: '40,230 110,210 185,185 260,155 335,115 410,70 485,20' },
  { label: 'Gold', color: '#4F46E5', points: '40,238 110,222 185,202 260,175 335,142 410,105 485,62' },
  { label: 'Silver', color: '#888780', points: '40,244 110,232 185,218 260,200 335,176 410,150 485,118' },
  { label: 'Strategic Minerals & Rare Earths', color: '#B4B2A9', points: '40,247 110,238 185,228 260,214 335,196 410,174 485,145' },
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
        <img src="/urano-logo-new.png" alt="Urano Kapital" />
        <span>Urano Kapital</span>
      </button>
      <nav aria-label="Main navigation">
        <button className={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>Platform</button>
        <button className={page === 'strategy' ? 'active' : ''} onClick={() => setPage('strategy')}>Strategy</button>
        <button onClick={goContact}>Contact</button>
      </nav>
    </header>
  );
}

function HomePage({ setPage }) {
  return (
    <main>
      <HeroSection setPage={setPage} />
      <CredBar />
      <ThesisSection />
      <StatsSection />
      <PhasesSection />
      <ApproachSection />
      <CapitalFlowSection />
      <FounderSection />
      <StructureSection />
      <ContactSection />
    </main>
  );
}

function HeroSection({ setPage }) {
  return (
    <section className="hero-section">
      <div className="hero-left">
        <p className="eyebrow"><span className="eyebrow-line" />Deep Tech Investment Platform · EU-Based · Since 2017</p>
        <h1>Capital structured for <em>system-level</em> transformation</h1>
        <p className="lead">
          Urano Kapital is a global investment platform backing radical technologies in AI, advanced energy,
          and strategic resources — the foundational layers defining the next industrial and economic paradigm.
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

function ThesisSection() {
  return (
    <section className="section" id="thesis">
      <div className="section-header">
        <div className="section-eyebrow"><span className="eyebrow-line" /><span>Investment thesis</span></div>
        <h2>Three structural forces.<br /><em>One coherent thesis.</em></h2>
        <p className="section-sub">We identify and back technologies at the intersection of intelligent systems, energy infrastructure, and the physical resources that power them both.</p>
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
          <p>Advanced nuclear fission, green hydrogen, and energy storage systems. Long-duration, capital-intensive technologies with system-level impact.</p>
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
        { num: '4', label: 'Investment phases deployed' },
        { num: '3', label: 'Core thesis pillars' },
      ].map(({ num, label }) => (
        <div className="stats-item" key={label}>
          <div className="stats-num">{num}</div>
          <div className="stats-label">{label}</div>
        </div>
      ))}
    </div>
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
        <p>Urano Kapital deploys capital pragmatically — primarily through private equity, but without dogma. We use the right instrument for each opportunity, whether structured debt, venture, digital assets, or green financing.</p>
        <blockquote>"We are not tied to a single asset class — we use the right instrument for the right opportunity."</blockquote>
        <p>Our platform structure — operating through House of Fenix as fund manager and LIFE3 as the investment banking arm — allows us to originate, structure, and execute across geographies and asset types with institutional rigor.</p>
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
  const years = ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'];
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
          <svg viewBox="0 0 540 270" xmlns="http://www.w3.org/2000/svg" aria-label="Capital flows chart">
            <defs>
              <style>{`.axis text { font-size: 10px; fill: #888780; font-family: 'DM Mono', monospace; }`}</style>
            </defs>
            {[0, 75, 150, 225].map(y => (
              <line key={y} x1="34" y1={y + 10} x2="510" y2={y + 10} stroke="#E8E6E0" strokeWidth="0.5" />
            ))}
            {chartData.map(({ color, points }) => (
              <polyline key={color} points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            ))}
            {years.map((y, i) => (
              <text key={y} x={40 + i * (470 / 11)} y="268" className="axis" textAnchor="middle" style={{fontSize:'9px',fill:'#888780',fontFamily:'monospace'}}>{y}</text>
            ))}
            {['300', '200', '100', '0'].map((v, i) => (
              <text key={v} x="28" y={20 + i * 75} className="axis" textAnchor="end" style={{fontSize:'9px',fill:'#888780',fontFamily:'monospace'}}>€{v}Bn</text>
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
        <img src="/gabriel-zanko-new.jpg" alt="Gabriel Žanko" loading="lazy" decoding="async" />
      </div>
      <div className="founder-copy">
        <div className="section-eyebrow"><span className="eyebrow-line" /><span>Leadership</span></div>
        <h2>Gabriel Žanko</h2>
        <p className="founder-title">General Partner, Urano Kapital · CEO, LIFE3</p>
        <p>Gabriel brings over 20 years of experience across finance, telecommunications, and deep technology — spanning PwC, Nokia, and Nokia Siemens. Born and raised in Venezuela, he developed early expertise in finance, audit, and complex systems in fast-moving environments, shaping a systems-oriented approach to capital and technology.</p>
        <p>Through LIFE3, he has structured and raised over $30M for global technology and infrastructure ventures, with $100M+ structured across AI, energy, and strategic resources across Europe, the Middle East, Asia, and the Americas.</p>
        <div className="founder-credentials">
          {[
            ['$30M+', 'Raised for technology and infrastructure projects globally'],
            ['$100M+', 'Structured across AI, energy, and financial infrastructure'],
            ['8 years', 'Operating and building the Urano Kapital platform'],
            ['WEF Davos · LEAP · Techstars · Startup World Cup', 'Speaker & mentor'],
            ['PwC · Nokia · Nokia Siemens', 'Early career background'],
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
          <div className="struct-logo">
            <img src="/urano-logo-new.png" alt="Urano Kapital" />
          </div>
          <p className="struct-entity">Fund manager</p>
          <h3>House of Fenix</h3>
          <p>EU-based umbrella platform managing Urano Kapital. Oversees fund strategy, LP relationships, and compliance.</p>
        </div>
        <div className="struct-card orange-top">
          <div className="struct-logo urano-badge">UK</div>
          <p className="struct-entity">Investment platform</p>
          <h3>Urano Kapital</h3>
          <p>Croatia-EU based investment strategy and fund platform. Issues SPVs per project and raises dedicated vehicles by sector.</p>
        </div>
        <div className="struct-card gray-top">
          <div className="struct-logo">
            <img src="/life3-logo-new.png" alt="LIFE3" />
          </div>
          <p className="struct-entity">Investment banking</p>
          <h3>LIFE3</h3>
          <p>Global deep tech investment banking arm. Originates deals, structures capital, and raises from LPs across the platform.</p>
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
  const [form, setForm] = React.useState({ firstName: '', lastName: '', email: '', website: '', message: '', updates: false });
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
        <p>Whether you are an LP evaluating the platform, a founder building in deep tech, or a co-investor — we want to hear from you.</p>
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

      <section className="section" id="strategy-thesis">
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

      <div className="strategy-divider" />

      <section className="section approach-section">
        <div className="approach-left">
          <div className="section-eyebrow"><span className="eyebrow-line" /><span>How we deploy capital</span></div>
          <h2>Each investment structured <em>independently.</em></h2>
          <p>We deploy capital through flexible, opportunity-specific structures — combining private equity ownership, selective venture investments, and deal-by-deal SPVs and syndications.</p>
          <blockquote>"Rather than forcing capital into fixed mandates, we structure each investment independently, aligning ownership, risk, and long-term value from day one."</blockquote>
          <p>In practice, this may involve forming dedicated vehicles alongside local partners, institutions, or co-investors to anchor capital in strategic projects — supporting advanced energy or industrial infrastructure initiatives within specific regions through aligned ownership and long-term participation.</p>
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
          <p>Urano Kapital anchors global capital in specific regions and markets, partnering locally to deploy capital into tangible, system-level technologies. We invest close to where infrastructure is built and adopted — supporting advanced energy, industrial capabilities, and critical supply chains that strengthen regional ecosystems while generating durable returns.</p>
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
        <button onClick={() => setPage('home')} aria-label="Urano Kapital home">
          <img src="/urano-logo-new.png" alt="Urano Kapital" />
        </button>
        <div>
          <strong>Urano Kapital</strong>
          <p>Deep Tech Investment Platform · House of Fenix · EU</p>
        </div>
      </div>
      <div className="footer-links">
        <button onClick={() => setPage('strategy')}>Strategy</button>
        <button onClick={() => setPage('home')}>Platform</button>
        <a href="mailto:team@urano.io">Contact</a>
        <a href="https://www.linkedin.com/in/gabrielzanko/" target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
      <p className="footer-legal">EU-based (Croatia) · Managed by House of Fenix · For qualified investors only. Not an offer to sell securities.</p>
    </footer>
  );
}

createRoot(document.getElementById('root')).render(<App />);
