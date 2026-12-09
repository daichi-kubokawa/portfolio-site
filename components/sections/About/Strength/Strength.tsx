"use client";

import { useState } from "react";
import styles from "./Strength.module.css";

const strengths = [
  {
    title: "使う人が困る場面を見つける",
    text: "使う人の話を聞き、作業のどこで迷うかを整理します。請求書発行アプリでは、次の担当者が作業を始める判断ができるよう、工程ごとの進み具合を見えるようにしました。",
  },
  {
    title: "仕様を整理し、認識を揃える",
    text: "今の画面や仕様をもとに、残す機能と変える点を整理します。判断が必要な点には背景と選択肢を添え、関係者が同じ前提で話せるようにします。",
  },
  {
    title: "試作して、使いにくさを改善する",
    text: "試作品を実際に使ってもらい、どこで迷い、何に手間がかかるかを確かめます。その結果をもとに、担当案件の見分け方やコメントの入力方法を見直しました。",
  },
];

export default function Strength() {
  const [openItems, setOpenItems] = useState<boolean[]>(
    strengths.map(() => false),
  );

  const handleToggle = (index: number) => {
    setOpenItems((current) =>
      current.map((isOpen, i) => (i === index ? !isOpen : isOpen)),
    );
  };

  return (
    <section>
      <h2 className={styles.title}>強み</h2>

      <div className={styles.list}>
        {strengths.map((strength, index) => {
          const isOpen = openItems[index];

          return (
            <article key={strength.title} className={styles.item}>
              <h3 className={styles.itemTitle}>
                <button
                  type="button"
                  className={styles.toggle}
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={`strength-detail-${index}`}
                >
                  {strength.title}
                  <span className={styles.icon} aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
              </h3>
              <div
                id={`strength-detail-${index}`}
                className={styles.panel}
                aria-hidden={!isOpen}
              >
                <div className={styles.clip}>
                  <p className={styles.text}>{strength.text}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
