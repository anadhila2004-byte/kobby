import { ArrowUpRight, BookOpen, Award, Calendar } from 'lucide-react'

export default function Publications() {
  return (
    <main className="page-shell">
      <header className="page-header compact">
        <div className="section-index">04 / Work</div>
        <h1>Ideas that challenge.<br /><em>Research that informs.</em></h1>
      </header>

      <section className="featured-publication">
        <div className="publication-label"><BookOpen size={18} /> Published research</div>
        <div className="publication-main">
          <p className="publication-number">01</p>
          <h2>Data Heist</h2>
          <p className="publication-subtitle">
            Assessing the Legal Validity of Consent Mechanisms under Ghana’s Data
            Protection Act, 2012 (Act 843) in the Context of Social Media Platforms
          </p>
          <div className="publication-meta">
            <span><Calendar size={15} /> September 2026</span>
            <a href="https://www.researchgate.net/publication/413938115" target="_blank" rel="noreferrer">
              Read publication <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="publication-grid">
        <article>
          <span className="card-index">02</span>
          <div>
            <span className="status">Under review</span>
            <h3>Crown or Campaign?</h3>
            <p>
              A Legal Examination of Chieftaincy and Active Party Politics in Ghana
              Under the 1992 Constitution and the Chieftaincy Act, 2008 (Act 759).
            </p>
          </div>
        </article>
      </section>

      <section className="development-section">
        <div className="section-heading">
          <span>Professional development</span>
          <h2>Continued growth</h2>
        </div>
        <div className="development-grid">
          <article><Award size={21} /><strong>Aspire Leaders Program</strong><span>Harvard-founded · Graduate, April 2026</span></article>
          <article><Award size={21} /><strong>Global Mentorship Initiative</strong><span>Three-month mentorship · 2026</span></article>
          <article><Award size={21} /><strong>HP LIFE / UNIDO</strong><span>Career Development Program · 2026</span></article>
        </div>
        <div className="certificate-row">
          <h3>Certificates & simulations</h3>
          <ul>
            <li>Clyde & Co — Commercial Law Job Simulation</li>
            <li>British Airways — Engineering Job Simulation</li>
            <li>Aspire Leaders Program Certificate</li>
            <li>HP LIFE — 9 professional development certificates</li>
          </ul>
        </div>
      </section>
    </main>
  )
}
