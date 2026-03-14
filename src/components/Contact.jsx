import React from 'react'

export default function Contact() {
  return (
    <section id="contact">
      <p className="section-heading">Contact</p>
      <p className="contact-intro">
        Open to full-time roles and collaborations. Feel free to reach out.
      </p>
      <div className="contact-row">
        {/* Replace these with your actual links */}
        <a className="contact-link" href="mailto:htetmyark@gmail.com">✉ Email</a>
        <a className="contact-link" href="https://sg.linkedin.com/in/htet-myark-aung" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a className="contact-link" href="https://github.com/htet-myark" target="_blank" rel="noreferrer">GitHub ↗</a>
      </div>
    </section>
  )
}
