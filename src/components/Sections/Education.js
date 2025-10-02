import React from "react";
import styles from "./Education.module.css";
import Card from "../UI/Card";

const educations = [
  {
    year: "2022 - sekarang",
    degree: "S1 Informatika",
    place: "Politeknik Negeri Jember",
  },
  { year: "2019-2022", degree: "IPA", place: "SMA Negeri Banyuwangi 1 " },
  {
    year: "2016-2019",
    degree: "",
    place: "MTSN 1 BANYUWANGI",
  },
  {
    year: "2010-2016",
    degree: "",
    place: "SD Muhammadiyah 2 Pakis Duren",
  },
];

const Education = () => (
  <section id="education" className={styles.education}>
    <h2>Education</h2>
    <div className={styles.educationList}>
      {educations.map((edu, i) => (
        <Card key={i} variant="outlined" size="medium">
          <div className={styles.educationItem}>
            <strong className={styles.year}>{edu.year}</strong>
            <p className={styles.info}>
              {edu.degree && (
                <span className={styles.degree}>{edu.degree} - </span>
              )}
              <span className={styles.place}>{edu.place}</span>
            </p>
          </div>
        </Card>
      ))}
    </div>
  </section>
);

export default Education;
