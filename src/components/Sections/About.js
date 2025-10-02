import React from "react";
import styles from "./About.module.css";
import Card from "../UI/Card";
import {
  MapPin,
  Mail,
  Phone,
  Calendar,
  Briefcase,
  GraduationCap,
} from "lucide-react";

const About = () => (
  <section id="about" className={styles.about}>
    <h2 className={styles.sectionTitle}>About Me</h2>

    <div className={styles.aboutContainer}>
      {/* Main Description Card */}
      <Card variant="outlined" size="large">
        <div className={styles.mainCard}>
          <h3 className={styles.cardTitle}>Who Am I?</h3>
          <p className={styles.description}>
            Saya seorang web developer dengan fokus pada frontend menggunakan
            React.js. Suka membangun antarmuka yang clean, modern, dan
            user-friendly. Passionate about creating seamless user experiences
            and always eager to learn new technologies.
          </p>
        </div>
      </Card>

      {/* Info Grid */}
      <div className={styles.infoGrid}>
        <Card variant="outlined" size="medium">
          <div className={styles.infoCard}>
            <MapPin className={styles.icon} />
            <div className={styles.infoContent}>
              <h4>Location</h4>
              <p>Jember, East Java, Indonesia</p>
            </div>
          </div>
        </Card>

        <Card variant="outlined" size="medium">
          <div className={styles.infoCard}>
            <Calendar className={styles.icon} />
            <div className={styles.infoContent}>
              <h4>Age</h4>
              <p>22 Years Old</p>
            </div>
          </div>
        </Card>

        <Card variant="outlined" size="medium">
          <div className={styles.infoCard}>
            <Briefcase className={styles.icon} />
            <div className={styles.infoContent}>
              <h4>Experience</h4>
              <p>2+ Years</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </section>
);

export default About;
