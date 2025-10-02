// Button.js
import React from "react";
import styles from "./Button.module.css";

const Button = ({ label, onClick, type = "button", variant = "primary" }) => {
  return (
    <button
      type={type}
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default Button;
