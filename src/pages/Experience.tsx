import { CalendarDays, ChevronRight } from 'lucide-react'

const roles = [
  {
    period: 'Jan 2026 – Aug 2026',
    organisation: 'Databank Financial Services Limited',
    location: 'Accra',
    role: 'Paralegal / Law School Intern',
    points: [
      'Reviewed commercial contracts and performed due diligence checks.',
      'Drafted legal processes in response to court orders.',
      'Maintained compliance calendars and supported SEC regulatory adherence.',
    ],
  },
  {
    period: 'Jan 2025 – Sep 2025',
    organisation: 'De Medeiros and Associates Law Firm',
    location: 'Accra',
    role: 'Legal Intern',
    points: ['Conducted legal research in labour, land and company law to support firm matters.'],
  },
  {
    period: 'Oct 2022 – Dec 2023',
    organisation: 'Darko, Kelly Delata & Associates',
    location: 'Accra',
    role: 'Legal Intern',
    points: [
      'Drafted legal documents and researched relevant law for case preparation.',
      'Welcomed clients and scheduled meetings.',
    ],
  },
  {
    period: 'Sep 2021 – Dec 2021',
    organisation: 'Libran Consults Law Firm',
    location: 'Central Region',
    role: 'Legal Intern',
    points: [
      'Researched contract, constitutional and company law.',
      'Handled legal drafting and office administration.',
    ],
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
              <ul>
                {item.points.map((point) => (
                  <li key={point}><ChevronRight size={15} /> {point}</li>
                ))}
              </ul>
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
