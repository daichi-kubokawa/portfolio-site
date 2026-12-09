import type { Metadata } from "next";
import styles from "./page.module.css";
import AboutHero from "@/components/sections/About/AboutHero/AboutHero";
import Strength from "@/components/sections/About/Strength/Strength";
import Skills from "@/components/sections/About/Skills/Skills";
import ViewWorks from "@/components/sections/About/ViewWorks/ViewWorks";
import FadeInOnScroll from "@/components/FadeInOnScroll";

export const metadata: Metadata = {
  title: "About",
  description:
    "品質保証・上流工程エンジニアとしての経験を活かし、UI/UX設計にも取り組む窪川大地のプロフィール。サービスデザイン、UXデザイン、Webデザインを中心に活動しています。",
};

export default function AboutPage() {
  return (
    <main className={styles.root}>
      <div className={styles.profile}>
        <FadeInOnScroll>
          <AboutHero />
        </FadeInOnScroll>
      </div>

      <div className={styles.details}>
        <FadeInOnScroll>
          <Strength />
        </FadeInOnScroll>

        <FadeInOnScroll>
          <Skills />
        </FadeInOnScroll>

        <FadeInOnScroll>
          <ViewWorks />
        </FadeInOnScroll>
      </div>
    </main>
  );
}
