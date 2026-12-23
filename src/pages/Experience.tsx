import { CalendarDays } from 'lucide-react'

const roles = [
  {
    period: 'Jan 2026 – Aug 2026',
    organisation: 'Databank Financial Services Limited',
    location: 'Accra',
    role: 'Paralegal / Law School Intern',
  },
  {
    period: 'Jan 2025 – Sep 2025',
    organisation: 'De Medeiros and Associates Law Firm',
    location: 'Accra',
    role: 'Legal Intern',
  },
  {
    period: 'Oct 2022 – Dec 2023',
    organisation: 'Darko, Kelly Delata & Associates',
    location: 'Accra',
    role: 'Legal Intern',
  },
  {
    period: 'Sep 2021 – Dec 2021',
    organisation: 'Libran Consults Law Firm',
    location: 'Central Region',
    role: 'Legal Intern',
  },
]

export default function Experience() {
  return (
    <main className="page-shell">
      <header className="page-header compact">
        <div className="section-index">03 / Experience</div>
        <h1>Experience shaped<br /><em>by real-world practice.</em></h1>
      </header>

      <section className="timeline">
        {roles.map((item) => (
          <article className="timeline-item" key={item.organisation}>
            <div className="timeline-period"><CalendarDays size={15} /> {item.period}</div>
            <div className="timeline-content">
              <div className="role-heading">
                <div>
                  <h2>{item.role}</h2>
                  <h3>{item.organisation}</h3>
                </div>
                <span>{item.location}</span>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="leadership-section">
        <div className="section-heading">
          <span>Beyond practice</span>
          <h2>Leadership & service</h2>
        </div>
        <div className="leadership-grid">
          <article><span>2022 – 2023</span><h3>The Law Room</h3><p>Facilitator · Curriculum planning and law student instruction</p></article>
          <article><span>2022 / 2023</span><h3>TEIN, KNUST</h3><p>Legal Advisor · Constitutional drafting and legal advice</p></article>
          <article><span>2022 / 2023</span><h3>Law Students' Union</h3><p>Deputy Legal Committee Head</p></article>
          <article><span>2022 / 2023</span><h3>Law Christian Fellowship</h3><p>Deputy Music Director</p></article>
        </div>
      </section>
    </main>
  )
}
