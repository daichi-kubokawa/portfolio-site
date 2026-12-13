"use client";

import type { MouseEvent } from "react";
import Icon from "./Icon";
import styles from "./ScrollCue.module.css";

type ScrollCueProps = {
  className?: string;
  href: `#${string}`;
  label: string;
};

export default function ScrollCue({ className, href, label }: ScrollCueProps) {
  const classes = className ? `${styles.cue} ${className}` : styles.cue;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const target = document.getElementById(href.slice(1));
    if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    event.preventDefault();
    if (window.location.hash !== href) {
      window.history.pushState(null, "", href);
    }
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <a href={href} aria-label={label} className={classes} onClick={handleClick}>
      <Icon name="arrowDown" className={styles.icon} />
    </a>
  );
}
