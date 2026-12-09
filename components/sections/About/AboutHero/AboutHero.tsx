import Image from "next/image";
import profile from "@/public/images/about/profile.webp";
import styles from "./AboutHero.module.css";

export default function AboutHero() {
  return (
    <section className={styles.content}>
      <Image
        src={profile}
        alt="Daichi Kubokawa"
        sizes="(width < 768px) min(320px, calc(100vw - 40px), 88vw), clamp(192px, 26vw, 320px)"
        className={styles.image}
      />

      <div>
        <h1 className={styles.lead}>
          使う人を知り、体験を設計する。
        </h1>

        <p className={styles.text}>
          業務システムやオフィス機器向けソフトウェアの開発に約7年携わり、要件定義・基本設計・品質検証を経験しました。プリンターシステムの刷新では、現行画面をもとに次期画面の仕様を整理し、要件定義からシステムテストまで担当しました。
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
