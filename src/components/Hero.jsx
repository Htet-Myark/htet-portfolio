import React from 'react'

export default function Hero() {
  return (
    <section id="hero">
      <p className="hero-label">Portfolio</p>
      <h1 className="hero-name">
        Hi, I'm <span>Htet Myark</span>.<br />IT Student &amp; Developer.
      </h1>
      <p className="hero-sub">
        Final-year Diploma in Information Technology (Software Development) student
        at Singapore Polytechnic, with hands-on experience in full-stack development,
        RPA automation, and AI systems.
      </p>
      <div className="hero-badges">
        <span className="badge">Singapore Polytechnic</span>
        <span className="badge">Software Development</span>
        <span className="badge">Graduating Apr 2026</span>
      </div>
    </section>
  )
}
