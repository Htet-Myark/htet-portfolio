import React from 'react'

const projects = [

  
  
  
]

export default function Projects() {
  return (
    <section id="projects">
      <p className="section-heading">Projects</p>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <div className="project-card" key={i}>
            <div className="project-top">
              <div className="project-title">{p.title}</div>
              <span className="project-org">{p.org}</span>
            </div>
            <p className="project-desc">{p.desc}</p>
            <div className="tags">
              {p.tags.map((t, j) => <span className="tag" key={j}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
