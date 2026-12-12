import Image from "next/image";
import profile from "@/public/images/about/profile.webp";
import styles from "./AboutHero.module.css";

export default function AboutHero() {
  return (
    <section className={styles.content}>
      <Image
        src={profile}
        alt="Daichi Kubokawa"
        loading="eager"
        sizes="(width < 768px) min(224px, calc(100vw - 40px)), clamp(192px, 26vw, 320px)"
        className={styles.image}
      />

      <div>
        <h1 className={styles.lead}>
          <span className={styles.line}>使う人を知り、</span>
          <span className={styles.line}>体験を設計する。</span>
        </h1>

        <p className={styles.text}>
          業務システムやオフィス機器向けソフトウェアの開発に約7年携わりました。既存の画面をもとに新しい画面に必要な機能や操作の流れを整理し、設計から動作確認まで担当しました。
        </p>

        <p className={styles.text}>
          現在はその経験を活かして、UI/UX設計に取り組んでいます。使う人の行動やつまずきを理解し、プロトタイプやユーザーテストを通じて体験を改善しています。
        </p>

        <p className={styles.education}>
          デジタルハリウッド 本科 UI/UXデザイン専攻
          サービスデザインコース修了（2026年3月）
        </p>
      </div>
    </section>
  );
}
