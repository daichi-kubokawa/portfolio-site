import styles from "./ViewWorks.module.css";

export default function ViewWorks() {
  return (
    <section>
      <h2 className={styles.title}>制作事例</h2>

      <p className={styles.text}>
        使う人がどこで困るのかを考え、どうすれば使いやすくなるかを試しました。どんな工夫をしたか、実際に使ってもらって何を見直したかを紹介します。
      </p>

      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Let the browser resolve the fragment after loading the home page. */}
      <a href="/#works" className={styles.button}>
        制作事例を見る
      </a>
    </section>
  );
}
