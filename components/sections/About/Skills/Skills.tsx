import { Fragment } from "react";
import styles from "./Skills.module.css";

const interviewSkill = "インタビュー・\nユーザーテスト";

const skillGroups = [
  {
    title: "課題整理・要件定義",
    skills: ["課題定義", "要件・\n仕様整理", "業務フロー\n整理", "仮説設計"],
  },
  {
    title: "UI/UXデザイン",
    skills: [
      "情報設計",
      "UI設計",
      "プロト\nタイピング",
      interviewSkill,
    ],
  },
  {
    title: "開発・品質保証",
    skills: ["基本設計", "テスト設計", "不具合分析", "テスト自動化"],
  },
];

export default function Skills() {
  return (
    <section>
      <h2 className={styles.title}>スキル</h2>

      <div className={styles.groups}>
        {skillGroups.map(({ title, skills }) => (
          <section key={title}>
            <h3 className={styles.groupTitle}>{title}</h3>
            <ul className={styles.list} role="list">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className={
                    skill === interviewSkill
                      ? `${styles.tag} ${styles.longLabel}`
                      : styles.tag
                  }
                >
                  {skill.split("\n").map((part, index) => (
                    <Fragment key={part}>
                      {index > 0 && <wbr />}
                      {part}
                    </Fragment>
                  ))}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
