"use client";

import AnimatedSection from "./AnimatedSection";
import styles from "./Skills.module.css";

import {
  Globe,
  LayoutDashboard,
  Palette,
  Database,
  Zap,
  Wrench,
} from "lucide-react";

const services = [
  {
    title: "Business Websites",
    icon: Globe,
    description:
      "Modern, responsive websites designed to establish a strong online presence and convert visitors into customers.",
  },
  {
    title: "Web Applications",
    icon: LayoutDashboard,
    description:
      "Custom dashboards, portals, and full-stack applications built for performance, scalability, and usability.",
  },
  {
    title: "Frontend Development",
    icon: Palette,
    description:
      "Interactive and visually appealing user interfaces built with React, Next.js, and modern UI practices.",
  },
  {
    title: "API & Database Integration",
    icon: Database,
    description:
      "Authentication systems, REST APIs, payment gateways, and seamless database integration.",
  },
  {
    title: "Performance Optimization",
    icon: Zap,
    description:
      "Improving website speed, responsiveness, SEO, and overall user experience.",
  },
  {
    title: "Maintenance & Support",
    icon: Wrench,
    description:
      "Bug fixes, feature enhancements, and ongoing support to keep your application running smoothly.",
  },
];

export default function Skills() {
  return (
    <section id="services" className={styles.skills}>
      <div className="section-container">
        <AnimatedSection>
          <span className="section-label">Services</span>

          <h2 className="section-title">
            Solutions I can{" "}
            <span className="gradient-text">
              build for you
            </span>
          </h2>

          <p className="section-subtitle">
            From business websites to full-stack applications, I help
            transform ideas into reliable and scalable digital products.
          </p>
        </AnimatedSection>

        <div className={styles.grid}>
          {services.map((service, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <div className={styles.cardIcon}>
                    <service.icon size={24} strokeWidth={2} />
                  </div>

                  <h3 className={styles.cardTitle}>
                    {service.title}
                  </h3>
                </div>

                <p className={styles.cardDescription}>
                  {service.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}