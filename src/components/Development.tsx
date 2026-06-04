"use client";

import AnimatedSection from "./AnimatedSection";
import styles from "./Development.module.css";

import {
  MessageSquare,
  PenTool,
  Code2,
  Bug,
  Rocket,
} from "lucide-react";

const process = [
  {
    icon: MessageSquare,
    title: "Discovery",
    description:
      "Understanding your goals, requirements, target audience, and project expectations.",
  },
  {
    icon: PenTool,
    title: "Planning & Design",
    description:
      "Creating the project structure, user flow, and interface strategy before development begins.",
  },
  {
    icon: Code2,
    title: "Development",
    description:
      "Building responsive, scalable, and high-performance applications using modern technologies.",
  },
  {
    icon: Bug,
    title: "Testing & Refinement",
    description:
      "Ensuring reliability, performance, and a smooth user experience across devices and browsers.",
  },
  {
    icon: Rocket,
    title: "Launch & Support",
    description:
      "Deploying the project and providing ongoing support, updates, and improvements when needed.",
  },
];

export default function Process() {
  return (
    <section id="process" className={styles.education}>
      <div className="section-container">
        <AnimatedSection>
          <span className="section-label">Project Workflow</span>

          <h2 className="section-title">
            How I turn ideas into{" "}
            <span className="gradient-text">
              successful digital products
            </span>
          </h2>

          <p className="section-subtitle">
            A structured workflow focused on clear communication,
            efficient execution, and high-quality results.
          </p>
        </AnimatedSection>

        <div className={styles.list}>
          {process.map((step, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className={styles.item}>
                <div className={styles.itemMain}>
                  <div className={styles.iconWrapper}>
                    <step.icon size={22} strokeWidth={2} />
                  </div>

                  <div>
                    <h3 className={styles.degree}>{step.title}</h3>
                    <span className={styles.institution}>
                      {step.description}
                    </span>
                  </div>
                </div>

                <div className={styles.itemMeta}>
                  <span className={styles.year}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}