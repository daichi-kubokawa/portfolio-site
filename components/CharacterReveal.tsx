import type { CSSProperties } from "react";
import styles from "./CharacterReveal.module.css";

export const CHARACTER_START_DELAY = 0.5;
export const CHARACTER_INTERVAL = 0.05;
export const CHARACTER_DURATION = 0.72;

export default function CharacterReveal({
  text,
  offset = 0,
}: {
  text: string;
  offset?: number;
}) {
  return Array.from(text, (character, index) => (
    <span
      key={index}
      aria-hidden="true"
      className={styles.character}
      style={
        {
          "--char-delay": `${CHARACTER_START_DELAY + (offset + index) * CHARACTER_INTERVAL}s`,
          "--char-duration": `${CHARACTER_DURATION}s`,
        } as CSSProperties
      }
    >
      {character}
    </span>
  ));
}
