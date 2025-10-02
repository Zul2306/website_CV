// E:\tutorial react\grid\src\components\UI\Card.js
import React from "react";
import styles from "./Card.module.css";

const Card = ({
  children,
  variant = "default",
  size = "medium",
  width,
  height,
}) => {
  const customStyle = {
    ...(width && { width }),
    ...(height && { height }),
  };

  return (
    <div
      className={`${styles.card} ${styles[variant]} ${styles[size]}`}
      style={customStyle}
    >
      {children}
    </div>
  );
};

export default Card;
