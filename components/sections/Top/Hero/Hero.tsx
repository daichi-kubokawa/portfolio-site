import type { CSSProperties } from "react";
import CharacterReveal, {
  CHARACTER_INTERVAL,
  CHARACTER_START_DELAY,
} from "@/components/CharacterReveal";
import Icon from "@/components/Icon";
import HeroBird from "./HeroBird";
import styles from "./Hero.module.css";

const name = ["DAICHI", "KUBOKAWA"];

const EYEBROW_REVEAL_DURATION = 0.75;
const BIRD_APPEARANCE_LEAD_MS = 100;

const totalChars = name.join("").length;

const eyebrowDelay =
  CHARACTER_START_DELAY + totalChars * CHARACTER_INTERVAL + 0.4;

export default function Hero() {
  return (
    <section
      className={styles.root}
      style={
        {
          "--eyebrow-delay": `${eyebrowDelay}s`,
          "--eyebrow-duration": `${EYEBROW_REVEAL_DURATION}s`,
        } as CSSProperties
      }
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h1 className={`fontEn ${styles.title}`} aria-label={name.join(" ")}>
            {name.map((line, index) => (
              <span key={line} className={styles.line}>
                <CharacterReveal text={line} offset={index === 0 ? 0 : name[0].length} />
              </span>
            ))}
          </h1>

          <p className={`uppercaseLabel ${styles.eyebrow}`}>
            UI/UX Design | Engineering
          </p>
        </div>
      </div>

      <span aria-hidden="true" className={styles.scrollCue}>
        <Icon name="arrowDown" className={styles.scrollCueIcon} />
      </span>

      <HeroBird
        initialAppearanceDelay={Math.round(eyebrowDelay * 1000) - BIRD_APPEARANCE_LEAD_MS}
      />
    </section>
  );
}
