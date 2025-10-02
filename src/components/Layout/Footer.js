import React from "react";
import styles from "./Footer.module.css";

const Footer = () => (
  <footer className={styles.footer}>
    <p>© {new Date().getFullYear()} Zulfikar. All Rights Reserved.</p>
  </footer>
);

export default Footer;
