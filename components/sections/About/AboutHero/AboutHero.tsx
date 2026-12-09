import Image from "next/image";
import CharacterReveal, {
  CHARACTER_DURATION,
  CHARACTER_INTERVAL,
  CHARACTER_START_DELAY,
} from "@/components/CharacterReveal";
import profile from "@/public/images/about/profile.webp";
import styles from "./AboutHero.module.css";

const firstLine = "使う人を知り、";
const secondLine = "体験を設計する。";
const headline = firstLine + secondLine;
const finalCharacterDelay =
  CHARACTER_START_DELAY + (headline.length - 1) * CHARACTER_INTERVAL;
export const aboutIntroDelay = finalCharacterDelay + CHARACTER_DURATION * 0.6;

export default function AboutHero() {
  return (
    <section className={styles.content}>
      <Image
        src={profile}
        alt="Daichi Kubokawa"
        loading="eager"
        sizes="(width < 768px) min(224px, calc(100vw - 40px)), clamp(192px, 26vw, 320px)"
        className={`${styles.image} ${styles.intro}`}
      />

      <div>
        <h1 className={styles.lead} aria-label={headline}>
          <span className={styles.line}>
            <CharacterReveal text={firstLine} />
          </span>
          <span className={styles.line}>
            <CharacterReveal text={secondLine} offset={firstLine.length} />
          </span>
        </h1>

        <p className={`${styles.text} ${styles.intro}`}>
          業務システムやオフィス機器向けソフトウェアの開発に約7年携わりました。既存の画面をもとに新しい画面に必要な機能や操作の流れを整理し、設計から動作確認まで担当しました。
        </p>

        <p className={`${styles.text} ${styles.intro}`}>
          現在はその経験を活かして、UI/UX設計に取り組んでいます。使う人の行動やつまずきを理解し、プロトタイプやユーザーテストを通じて体験を改善しています。
        </p>

        <p className={`${styles.education} ${styles.intro}`}>
          デジタルハリウッド 本科 UI/UXデザイン専攻
          サービスデザインコース修了（2026年3月）
        </p>
      </div>
    </section>
  );
}
