"use client";

import AnimatedSection from "./AnimatedSection";
import styles from "./Achievements.module.css";

const achievements = [
  "Solved 400+ quantitative and algorithmic problems across platforms like LeetCode, GFG, enhancing structured problem-solving skills.",
  "Rank holder in International Olympiads during school years.",
  "Ranked in the top 7% among 1.89 lakh candidates in JEE Advanced 2023.",
];

const extracurriculars = [
  "Volunteered as a mentor for incoming freshers, helping them transition smoothly into campus and academic life.",
  "Participated in Inter-Class Badminton Championship.",
];

export default function Achievements() {
  return (
    <section id="achievements" className={styles.achievements}>
      <div className="section-container">
        <AnimatedSection>
          <span className="section-label">Milestones</span>
          <h2 className="section-title">
            Honours & <span className="gradient-text">Achievements</span>
          </h2>
        </AnimatedSection>

        <div className={styles.grid}>
          <AnimatedSection delay={0.1}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Academic & Technical</h3>
              <ul className={styles.list}>
                {achievements.map((item, i) => (
                  <li key={i}>
                    <span className={styles.icon}>🏆</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Extra-Curricular</h3>
              <ul className={styles.list}>
                {extracurriculars.map((item, i) => (
                  <li key={i}>
                    <span className={styles.icon}>🌟</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
