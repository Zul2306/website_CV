import React from "react";
import styles from "./Skills.module.css";
import Card from "../UI/Card";

const skills = [
  { name: "React", level: "90%" },
  { name: "JavaScript", level: "85%" },
  { name: "CSS", level: "80%" },
];

const Skills = () => (
  <section
    id="skills"
    style={{
      padding: "6rem 2rem",
      background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <Card variant="outlined" width="90%" style={{ maxWidth: "800px" }}>
      <h2 className={styles.title}>My Skills</h2>
      <div className={styles.skillList}>
        {skills.map((skill, i) => (
          <div key={i} className={styles.skill}>
            <div className={styles.skillHeader}>
              <span className={styles.skillName}>{skill.name}</span>
              <span className={styles.skillLevel}>{skill.level}</span>
            </div>
            <div className={styles.bar}>
              <div
                className={styles.progress}
                style={{ width: skill.level }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  </section>
);

export default Skills;
