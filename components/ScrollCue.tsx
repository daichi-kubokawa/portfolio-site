import Icon from "./Icon";
import styles from "./ScrollCue.module.css";

type ScrollCueProps = {
  className?: string;
  href: string;
  label: string;
};

export default function ScrollCue({ className, href, label }: ScrollCueProps) {
  const classes = className ? `${styles.cue} ${className}` : styles.cue;
  return (
    <a href={href} aria-label={label} className={classes}>
      <Icon name="arrowDown" className={styles.icon} />
    </a>
  );
}
