import React from "react";
import styles from "./Experience.module.css";
import Card from "../UI/Card";

const experiences = [
  { year: "AGUSTUS-DESEMBER 2024", role: "Developer", company: "PT. ARSENET GLOBAL SOLUSI" },
];

const Experience = () => (
  <section id="experience" className={styles.experience}>
    <h2>Experience</h2>
    <div className={styles.experienceGrid}>
      {experiences.map((exp, i) => (
        <Card key={i} variant="outlined" size="medium">
          <div className={styles.experienceCard}>
            <span className={styles.experienceYear}>{exp.year}</span>
            <h3 className={styles.experienceRole}>{exp.role}</h3>
            <p className={styles.experienceCompany}>{exp.company}</p>
          </div>
        </Card>
      ))}
    </div>
  </section>
);

export default Experience;
