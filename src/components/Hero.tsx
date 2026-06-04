"use client";

import { motion } from "framer-motion";
import Spline from '@splinetool/react-spline';
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      {/* Spline 3D Placeholder — will be replaced with actual Spline scene */}
      <div className={styles.splineContainer}>
        {/* 
          PLACEHOLDER: Replace this div with:
          import Spline from '@splinetool/react-spline';
          <Spline scene="YOUR_SPLINE_URL_HERE" />
        */}
        <Spline scene="https://prod.spline.design/evLCzAxZRHopweRR/scene.splinecode" />      </div>

      <div className={styles.gridOverlay} />

      {/* Content overlay */}
      <div className={styles.content}>
        <motion.p
          className={styles.greeting}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          AI Agent Developer
        </motion.p>

        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          Haris Imam
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          I help clients automate their workflows by building custom AI Agents.  Let&apos;s build your AI workforce.
        </motion.p>

        <motion.div
          className={styles.cta}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <a href="#contact" className="btn-secondary">
            Start a Project
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#projects" className="btn-secondary">
            View Work
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <div className={styles.scrollMouse}>
          <div className={styles.scrollDot} />
        </div>
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
}
