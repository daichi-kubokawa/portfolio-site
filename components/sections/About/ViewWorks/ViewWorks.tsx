import Link from "next/link";
import styles from "./ViewWorks.module.css";

export default function ViewWorks() {
  return (
    <section>
      <h2 className={styles.title}>制作事例</h2>

      <p className={styles.text}>
        請求書発行の進行管理や展示会案件の支援など、業務の課題に取り組んだ制作事例をまとめています。課題をどう捉え、ユーザーテストで得た気づきを設計にどう反映したかを紹介します。
      </p>

      <Link href="/#works" className={styles.button}>
        制作事例を見る
      </Link>
    </section>
  );
}
