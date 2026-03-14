import React from 'react'

const experiences = [
  {
    date: 'April 2025 –February 2026',
    role: 'Junior RPA Developer (Intern)',
    org: 'PSA Corporation Ltd',
    bullets: [
      'Created and maintained RPA bots using UiPath and Power Automate',
      'Provided Level 1 helpdesk support and liaised with stakeholders to resolve issues',
      'Contributed to technical decisions of product features and improvements',
      'Conducted testing and technical development for project workflows',
      'Supported decision-making in designing new features and modules',
      'Collaborated with cross-functional teams to ensure smooth project delivery',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience">
      <p className="section-heading">Experience</p>
      {experiences.map((exp, i) => (
        <div className="exp-item" key={i}>
          <div className="exp-date">{exp.date}</div>
          <div>
            <div className="exp-role">{exp.role}</div>
            <div className="exp-org">{exp.org}</div>
            <ul className="exp-bullets">
              {exp.bullets.map((b, j) => <li key={j}>{b}</li>)}
            </ul>
          </div>
        </div>
      ))}
    </section>
  )
}
