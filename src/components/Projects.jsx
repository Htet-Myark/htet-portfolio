import React from 'react'

const projects = [
  {
    title: "Shrtner",
    org: "Click to view the project",
    link: "https://files-vkom.onrender.com",
    desc: "A URL shortening service hosted with Render and NeonDB, built with Node.js, Express, and PostgreSQL.",
    tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "PostgreSQL"]
  },
  {
    title: "Calculator",
    org: "Click to view the project",
    link: "https://calculator-tyks.onrender.com/",
    desc: "A simple calculator app built with React, hosted on Render. It supports basic arithmetic operations and has a clean, responsive design.",
    tags: ["HTML", "CSS", "JavaScript", "React"]
  }
  ,{
    title: "FOP2 Assignment - University Information Project",
    org: "Click to view the project",
    link: "https://files-vkom.onrender.com/FOP2",
    desc: "A university information project built as part of the Fundamentals of Programming 2 course.",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "Node.js", "Express","Rest API"]
   
  }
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
              <a href={p.link} className="project-org" target="_blank" rel="noopener noreferrer">
                {p.org}
              </a>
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