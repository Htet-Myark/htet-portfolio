import React from 'react'

const certs = [
  {
    name: "Certificate in Data & Analytics",
    issuer: "Singapore Polytechnic"
  },
  {
    name: "Certification in AI Ethics & Governance (Associate Level)",
    issuer: "Singapore Computer Society"
  }
]

export default function Certificates() {
  return (
    <section id="certs">
      <p className="section-heading">Certificates</p>
      <div className="certs-list">
        {certs.map((c, i) => (
          <div className="cert-card" key={i}>
            <div className="cert-name">{c.name}</div>
            <div className="cert-issuer">{c.issuer}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
