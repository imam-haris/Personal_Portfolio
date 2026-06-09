"use client";

import AnimatedSection from "./AnimatedSection";
import styles from "./Projects.module.css";

const projects = [
  {
    title: "Meet.AI | SaaS AI Agent Platform",
    tags: ["Next.js", "React", "BetterAuth", "Neon", "Drizzle ORM"],
    points: [
      "Built a full-featured SaaS application with real-time AI-powered video calling and agent automation.",
      "Implemented authentication & subscription management and integrated database logic for secure user data handling.",
      "Designed and integrated searchable meeting transcripts and context-aware AI chat, enhancing collaborative workflow for end users.",
      "Coordinated UI/UX improvements, API integrations, and responsive layouts to optimize usability on both desktop and mobile devices.",
    ],
    link: "#",
    github: "https://github.com/imam-haris/Cognicall",
  },
  {
    title: "IITBHU MUN Website | Web Development",
    tags: ["React.js", "SEO", "Meta Tags"],
    points: [
      "Collaboratively developed the official website for IIT BHU's Model United Nations.",
      "Engineered a fully responsive, SEO-optimized front-end, enhancing user accessibility across devices.",
      "Addressed bugs, implemented meta tags.",
      "Implemented component-based architecture with reusable UI blocks for sections like event details, team info, and registration.",
      "Coordinated with content and design teams to align the UI/UX with brand guidelines and real-time updates.",
    ],
    link: "https://iitbhumun.com/",
    github: "https://github.com/imam-haris/iitv-mun",
  },
];

export default function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className="section-container">
        <AnimatedSection>
          <span className="section-label">Projects</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">work</span>
          </h2>
          <p className="section-subtitle">
            A selection of projects that showcase my full-stack capabilities.
          </p>
        </AnimatedSection>

        <div className={styles.grid}>
          {projects.map((project, i) => (
            <AnimatedSection key={i} delay={i * 0.2} className={styles.cardWrapper}>
              <div className={styles.card}>
                <div className={styles.cardContent}>
                  <h3 className={styles.title}>{project.title}</h3>
                  <div className={styles.tags}>
                    {project.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ul className={styles.points}>
                    {project.points.map((point, j) => (
                      <li key={j}>{point}</li>
                    ))}
                  </ul>
                </div>
                <div className={styles.cardFooter}>
                  <a href={project.github} className={styles.link} style={{ cursor: "pointer" }} target="_blank" rel="noopener noreferrer">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                    </svg>
                    Source Code
                  </a>
                  <a href={project.link} className={styles.link} style={{ cursor: "pointer" }} target="_blank" rel="noopener noreferrer">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                    Live Demo
                  </a>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
