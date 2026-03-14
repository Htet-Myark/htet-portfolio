import React from 'react'

export default function About() {
  return (
    <section id="about">
      <p className="section-heading">About Me</p>
      <div className="about-grid">
        <div className="about-text">
          <p>
            I'm a software development student with a strong foundation in both
            front-end and back-end technologies. My journey into IT was driven by
            a love for math and logic, and I've since built experience across
            enterprise systems, RPA workflows, and web applications.
          </p>
          <p>
            I enjoy working across the full stack — from crafting clean UIs to
            integrating APIs and deploying containerised services.
          </p>
        </div>
        <ul className="detail-list">
          <li>Singapore Polytechnic, Dip. in IT (Software Development)</li>
          <li>Graduating April 2026</li>
          <li>Internship at PSA </li>
          <li>Speak Burmese and English</li>
        </ul>
      </div>
    </section>
  )
}
