import Link from "next/link";
import styles from "./AboutPreview.module.css";
import FadeInOnScroll from "@/components/FadeInOnScroll";

export default function AboutPreview() {
  return (
    <section className={styles.root}>
      <div className="container">
        <FadeInOnScroll>
          <div className={styles.inner}>
            <h2 className="homeSectionHeading">私について</h2>

            <div className={styles.content}>
              <div className={styles.textGroup}>
                <p className={styles.text}>
                  業務システムやソフトウェアの開発に約7年携わり、要件定義から設計、品質検証、改修まで経験してきました。
                </p>
                <p className={styles.text}>
                  現在はUI/UX設計に取り組んでいます。使う人がどこで迷うのかを調べ、生成AIも活用しながら試作品をつくり、ユーザーテストで得た気づきを画面や操作の流れの改善につなげています。
                </p>
              </div>

              <Link href="/about" className={`fontEn ${styles.button}`}>
                詳しく見る
              </Link>
            </div>
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
