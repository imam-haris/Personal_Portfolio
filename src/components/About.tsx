"use client";

import AnimatedSection from "./AnimatedSection";
import styles from "./About.module.css";
import {
  Code2,
  MonitorSmartphone,
  Database,
  Workflow,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    label: "Full-Stack Development",
    sublabel: "Frontend • Backend • Database",
  },
  {
    icon: MonitorSmartphone,
    label: "Modern Tech Stack",
    sublabel: "React • Next.js • Node.js",
  },
  {
    icon: Database,
    label: "Responsive Design",
    sublabel: "Desktop • Tablet • Mobile",
  },
  {
    icon: Workflow,
    label: "API Integration",
    sublabel: "Authentication • Payments • REST APIs",
  },
];

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="section-container">
        <AnimatedSection>
          <span className="section-label">About</span>

          <h2 className="section-title">
            Building{" "}
            <span className="gradient-text">
              modern web applications
            </span>{" "}
            that solve real problems
          </h2>

          <p className="section-subtitle">
            I help businesses, startups, and individuals turn ideas into
            fast, scalable, and user-friendly digital products.
          </p>
        </AnimatedSection>

        <div className={styles.grid}>
          <AnimatedSection delay={0.1} className={styles.bio}>
            <div className={styles.bioCard}>
              <p>
                I'm a <strong>Full-Stack Developer</strong> passionate about building
                modern web applications, AI-powered tools, and intelligent automation
                systems using <strong>React</strong>, <strong>Next.js</strong>,
                <strong> Node.js</strong>, <strong>TypeScript</strong>, and emerging AI
                technologies.
              </p>

              <p>
                I help businesses, startups, and creators transform ideas into scalable
                digital products—from high-converting websites and interactive dashboards
                to workflow automation platforms and AI-driven solutions that improve
                efficiency and user experience.
              </p>

              <p>
                Through professional internship experience and hands-on development work,
                I've built production-ready applications, REST APIs, reporting systems,
                and automation workflows designed to solve real-world challenges and
                streamline operations.
              </p>

              <p>
                My approach combines clean architecture, thoughtful design, and modern AI
                capabilities to create solutions that are fast, reliable, and built for
                measurable business impact. Whether it's developing a full-stack
                application, integrating AI features, or automating repetitive processes,
                I focus on delivering technology that drives results.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3} className={styles.highlights}>
            {highlights.map((h, i) => (
              <AnimatedSection key={i} delay={0.2 + i * 0.1}>
                <div className={styles.highlightCard}>
                  <span className={styles.highlightIcon}>
                    <h.icon />
                  </span>

                  <div>
                    <span className={styles.highlightLabel}>
                      {h.label}
                    </span>

                    <span className={styles.highlightSub}>
                      {h.sublabel}
                    </span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}