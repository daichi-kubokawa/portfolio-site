"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "@/components/Icon";
import styles from "./Header.module.css";

const navigationLinks = [
  { label: "WORKS", href: "/#works" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "mailto:kubokawa.info@gmail.com" },
] as const;

const scrollThreshold = 8;
const topVisibleDistance = 64;

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const pathname = usePathname();

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    handleClose();

    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleWorksClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    handleClose();

    if (pathname === "/") {
      e.preventDefault();
      const target = document.getElementById("works");

      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        handleClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleMediaChange);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleMediaChange);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) return;

    const getScrollPosition = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      return Math.max(0, Math.min(window.scrollY, maxScroll));
    };

    let lastScrollPosition = getScrollPosition();
    const resetFrame = window.requestAnimationFrame(() => {
      lastScrollPosition = getScrollPosition();
      setIsHidden(false);
    });

    const handleScroll = () => {
      const position = getScrollPosition();
      const distance = position - lastScrollPosition;

      if (position <= topVisibleDistance) {
        setIsHidden(false);
      } else if (Math.abs(distance) < scrollThreshold) {
        return;
      } else {
        setIsHidden(distance > 0);
      }

      lastScrollPosition = position;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(resetFrame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isOpen, pathname]);

  const renderNavigationLinks = (linkClassName: string) =>
    navigationLinks.map(({ label, href }) => {
      const className = `fontEn ${linkClassName}`;

      if (href.startsWith("mailto:")) {
        return (
          <a key={href} href={href} className={className} onClick={handleClose}>
            {label}
          </a>
        );
      }

      return (
        <Link
          key={href}
          href={href}
          className={className}
          onClick={href === "/#works" ? handleWorksClick : handleClose}
        >
          {label}
        </Link>
      );
    });

  return (
    <>
      <header
        className={
          isHidden && !isOpen ? `${styles.root} ${styles.hidden}` : styles.root
        }
      >
        <div className={`container ${styles.inner}`}>
          <Link
            href="/"
            className={`fontEn ${styles.logo}`}
            onClick={handleLogoClick}
          >
            DAICHI KUBOKAWA
          </Link>

          <nav className={styles.nav} aria-label="Global navigation">
            {renderNavigationLinks(styles.link)}
          </nav>

          <button
            type="button"
            className={styles.menuButton}
            onClick={handleOpen}
            aria-label="Open menu"
            aria-expanded={isOpen}
            aria-controls="global-menu"
          >
            <Icon name="menu" size={28} />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.overlay}
            id="global-menu"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            <div className={styles.overlayHeader}>
              <div className={`container ${styles.inner}`}>
                <Link
                  href="/"
                  className={`fontEn ${styles.overlayLogo}`}
                  onClick={handleLogoClick}
                >
                  DAICHI KUBOKAWA
                </Link>

                <button
                  type="button"
                  className={styles.closeButton}
                  onClick={handleClose}
                  aria-label="Close menu"
                >
                  <Icon name="close" size={28} />
                </button>
              </div>
            </div>

            <motion.div
              className={`container ${styles.overlayInner}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{
                duration: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <nav className={styles.modalNav} aria-label="Mobile navigation">
                {renderNavigationLinks(styles.modalLink)}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
