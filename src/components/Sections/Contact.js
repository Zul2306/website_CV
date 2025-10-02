// src/components/Contact/Contact.js
import React from "react";
import styles from "./Contact.module.css";
import Card from "../UI/Card";
import { Mail, Instagram, Phone } from "lucide-react";

const Contact = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Card variant="outlined" style="large">
        <h3 className={styles.title}>Contact Me</h3>
        <div className={styles.contactContainer}>
          <div className={styles.contactItem}>
            <Mail className={styles.icon} />
            <a href="mailto:example@email.com">example@email.com</a>
          </div>
          <div className={styles.contactItem}>
            <Instagram className={styles.icon} />
            <a
              href="https://instagram.com/username"
              target="_blank"
              rel="noreferrer"
            >
              @username
            </a>
          </div>
          <div className={styles.contactItem}>
            <Phone className={styles.icon} />
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noreferrer"
            >
              +62 812-3456-7890
            </a>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Contact;
