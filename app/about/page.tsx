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
        <div className={styles.profileContent}>
          <AboutHero />
        </div>
      </div>

      <div className={styles.details}>
        <div className={styles.detailsContent}>
          <div id="strength">
            <Strength />
          </div>

          <div id="skills">
            <FadeInOnScroll>
              <Skills />
            </FadeInOnScroll>
          </div>

          <div id="qualifications">
            <FadeInOnScroll>
              <section>
                <h2 className={styles.qualificationTitle}>保有資格</h2>
                <ul className={styles.qualificationList}>
                  <li>応用情報技術者試験</li>
                  <li>基本情報技術者試験</li>
                  <li>色彩検定 3級</li>
                </ul>
              </section>
            </FadeInOnScroll>
          </div>

          <div id="about-works">
            <FadeInOnScroll>
              <ViewWorks />
            </FadeInOnScroll>
          </div>
        </div>
      </div>
    </main>
  );
}
