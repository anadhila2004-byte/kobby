import { GraduationCap, Languages, BriefcaseBusiness, Award } from 'lucide-react'

export default function About() {
  const practices = [
    'Commercial law',
    'Technology and data protection law',
    'Real estate and land law',
    'Natural resources law',
    'Corporate and company law',
    'Labour law',
  ]

  return (
    <main className="page-shell">
      <header className="page-header">
        <div className="section-index">02 / Profile</div>
        <h1>Practical counsel.<br /><em>Enduring perspective.</em></h1>
      </header>

      <section className="profile-grid">
        <div className="profile-summary">
          <p className="lead">
            Ghanaian Bar lawyer with hands-on experience across corporate,
            commercial, labour, land and contract matters.
          </p>
          <p>
            My work spans legal research, drafting, due diligence and regulatory
            compliance, including adherence to Securities and Exchange Commission
            requirements. I am motivated to advance justice and promote institutional
            transformation within a professional legal environment.
          </p>
        </div>
        <div className="profile-card">
          <GraduationCap size={28} />
          <span>Professional qualification</span>
          <strong>Ghana School of Law</strong>
          <p>Professional Law Course • Qualifying Certificate in Law</p>
        </div>
      </section>

      <section className="practice-section">
        <div className="section-heading">
          <span>Areas of practice</span>
          <h2>Core expertise</h2>
        </div>
        <div className="practice-list">
          {practices.map((practice, index) => (
            <div className="practice-item" key={practice}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{practice}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="credentials-grid">
        <article>
          <BriefcaseBusiness size={22} />
          <span>Education</span>
          <h3>LL.B</h3>
          <p>Kwame Nkrumah University of Science and Technology</p>
        </article>
        <article>
          <Languages size={22} />
          <span>Languages</span>
          <h3>English · Twi · French</h3>
          <p>Fluent · Conversational · Basic</p>
        </article>
        <article>
          <Award size={22} />
          <span>Recognitions</span>
          <h3>2 certificates</h3>
          <p>Service awards from TEIN and the Law Christian Fellowship</p>
        </article>
      </section>
    </main>
  )
}
