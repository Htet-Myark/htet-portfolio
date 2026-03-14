import React from "react";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "Python",
  "Java",
  "SQL",
  "React",
  "React Native",
  "Vite",
  "Node.js",
  "Express",
  "REST API",
  "MySQL",
  "PostgreSQL",
  "UiPath",
  "Power Automate",
  "Docker",
  "AWS Basics",
  "CI/CD",
  "Git"
];

const styles = {
  cards: { display: "flex", flexWrap: "wrap", gap: ".5rem" },
  card: {
    fontSize: "13px",
    fontFamily: "DM Mono, monospace",
    padding: "6px 14px",
    background: "#fff",
    border: "1px solid #e3e3d8",
    borderRadius: "6px",
    color: "#18180f",
    cursor: "default",
  },
};

export default function Skills() {
  return (
    <section id="skills">
      <p className="section-heading">Skills</p>
      <div style={styles.cards}>
        {skills.map((skill, i) => (
          <div key={i} style={styles.card}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
