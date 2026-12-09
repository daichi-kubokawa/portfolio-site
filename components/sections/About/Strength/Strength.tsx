"use client";

import { useState } from "react";
import styles from "./Strength.module.css";

const strengths = [
  {
    title: "使う人が困る場面を見つける",
    text: "ヒアリングで聞いた困りごとを、実際の作業の流れに沿って整理します。請求書発行アプリの制作では、前の工程が終わったか分からず、次の担当者が作業を始める判断に迷う場面に着目しました。そこから、工程ごとの進み具合を確認できることを設計の優先事項にしました。",
  },
  {
    title: "仕様を整理し、認識を揃える",
    text: "現行の仕様と新しい要件を照らし合わせ、引き継ぐ動作と変更する点を文書にまとめます。プリンターシステムの刷新では、現行画面をもとに次期画面の仕様を整理しました。判断が必要な点は背景と選択肢を添えて示し、関係者が同じ前提でレビューできるようにします。",
  },
  {
    title: "試作して、使いにくさを改善する",
    text: "操作できる試作品をつくり、ユーザーテストでは何を確かめたいかを決めてから、実際の利用場面に近い課題を用意します。請求書発行アプリでは、自分が担当する案件を見分けづらいことや、コメント入力が負担になることが分かり、画面の表示や入力方法を見直しました。",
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
