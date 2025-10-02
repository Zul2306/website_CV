import React from "react";
import styles from "./Hero.module.css";
import Card from "../UI/Card";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";

const Hero = () => {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.heroContainer}>
        {/* Profile Card */}
        <Card variant="elevated" size="large">
          <div className={styles.profileCard}>
            <img
              src="\images\profil.JPG"
              alt="Profile"
              className={styles.profile}
            />
            <h1 className={styles.name}>Zulfikar</h1>
            <p className={styles.title}>Developer</p>
            <p className={styles.subtitle}>React Enthusiast 🚀</p>

            {/* Social Links */}
            <div className={styles.socialLinks}>
              <a
                href="https://github.com/Zul2306"
                target="_blank"
                rel="noreferrer"
                className={styles.socialIcon}
              >
                <Github />
              </a>
              <a
                href="https://www.linkedin.com/in/zulfikar-ridho-yuniar-3227a924a/"
                target="_blank"
                rel="noreferrer"
                className={styles.socialIcon}
              >
                <Linkedin />
              </a>
              <a
                href="https://instagram.com/zulfikar.ry"
                target="_blank"
                rel="noreferrer"
                className={styles.socialIcon}
              >
                <Instagram />
              </a>
            </div>
          </div>
        </Card>

        {/* Info Cards Grid */}
        <div className={styles.infoGrid}>
          <Card variant="outlined" size="medium">
            <div className={styles.statCard}>
              <h3 className={styles.statNumber}>2+</h3>
              <p className={styles.statLabel}>Years Experience</p>
            </div>
          </Card>

          <Card variant="outlined" size="medium">
            <div className={styles.statCard}>
              <h3 className={styles.statNumber}>10+</h3>
              <p className={styles.statLabel}>Projects Completed</p>
            </div>
          </Card>

          <Card variant="outlined" size="medium">
            <div className={styles.statCard}>
              <h3 className={styles.statNumber}>5+</h3>
              <p className={styles.statLabel}>Technologies</p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Hero;
