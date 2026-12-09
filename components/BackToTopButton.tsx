"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import styles from "./BackToTopButton.module.css";

export default function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      className={`${styles.button} ${isVisible ? styles.isVisible : ""}`}
      onClick={handleClick}
      aria-label="ページ上部へ戻る"
    >
      <Icon name="arrowUp" size={22} className={styles.icon} />
    </button>
  );
}
