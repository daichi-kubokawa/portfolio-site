import Link from "next/link";
import styles from "./ViewWorks.module.css";

export default function ViewWorks() {
  return (
    <section>
      <h2 className={styles.title}>制作事例</h2>

      <p className={styles.text}>
        使う人がどこで困るのかを考え、どうすれば使いやすくなるかを試しました。どんな工夫をしたか、実際に使ってもらって何を見直したかを紹介します。
      </p>

      <Link href="/#works" className={styles.button}>
        制作事例を見る
      </Link>
    </section>
  );
}
