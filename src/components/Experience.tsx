"use client";

import AnimatedSection from "./AnimatedSection";
import styles from "./Experience.module.css";

const experiences = [
  // {
  //   type: "internship",
  //   title: "Software Engineering Intern",
  //   company: "Ingenious Infra",
  //   period: "Nov 2025 — Jan 2026",
  //   points: [
  //     "Developed a web-based internal dashboard to track house-to-main pipeline connections.",
  //     "Designed database schema to store customer connection status, installation progress, and workforce allocation.",
  //     "Built REST APIs for updating and retrieving pipeline installation records.",
  //     "Automated daily progress reports, reducing manual reporting effort by 30%.",
  //     "Integrated geolocation data to visualize pipeline connection clusters and improve monitoring efficiency.",
  //   ],
  // },
  {
    type: "role",
    title: "Technical Head",
    company: "IIT BHU Model United Nations",
    period: "2025 — Present",
    points: [
      "Led the technical initiatives of IIT BHU MUN, overseeing the development and maintenance of the organization's digital presence.",
      "Designed and developed the official IIT BHU MUN website (www.iitbhumun.com) using modern web technologies, focusing on performance, responsiveness, and user experience.",
      "Collaborated with organizing, design, and outreach teams to implement event information systems, registration workflows, and digital solutions that streamlined delegate engagement and event operations.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className={styles.experience}>
      <div className="section-container">
        <AnimatedSection>
          <span className="section-label">Experience</span>
          <h2 className="section-title">
            Where I&apos;ve <span className="gradient-text">worked</span>
          </h2>
          <p className="section-subtitle">
            Professional experience and leadership roles.
          </p>
        </AnimatedSection>

        <div className={styles.timeline}>
          {experiences.map((exp, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className={styles.card}>
                <div className={styles.cardAccent} />
                <div className={styles.cardHeader}>
                  <div>
                    <span className={styles.badge}>
                      {exp.type === "internship" ? "Internship" : "Leadership"}
                    </span>
                    <h3 className={styles.role}>{exp.title}</h3>
                    <span className={styles.company}>{exp.company}</span>
                  </div>
                  <span className={styles.period}>{exp.period}</span>
                </div>
                <ul className={styles.points}>
                  {exp.points.map((point, j) => (
                    <li key={j}>
                      <span className={styles.bullet} />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
