import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.root}>
      <div className={`container ${styles.inner}`}>
        <nav className={styles.nav} aria-label="Footer navigation">
          <Link href="/about" className={`fontEn ${styles.link}`}>
            ABOUT
          </Link>
          <a
            href="mailto:kubokawa.info@gmail.com"
            className={`fontEn ${styles.link}`}
          >
            CONTACT
          </a>
          <a
            href="https://github.com/daichi-kubokawa"
            target="_blank"
            rel="noopener noreferrer"
            className={`fontEn ${styles.link}`}
          >
            GitHub
          </a>
        </nav>
        <p className={`fontEn ${styles.copy}`}>
          &copy; {new Date().getFullYear()} Daichi Kubokawa
        </p>
      </div>
    </footer>
  );
}
