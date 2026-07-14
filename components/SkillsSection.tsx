import { skills } from '@/data/skills';
import styles from './SkillsSection.module.css';

export function SkillsSection() {
  return (
    <div className={styles.grid}>
      {skills.map((skill) => (
        <div key={skill.name} className={`${styles.block} ${styles[skill.color]}`}>
          <div className={styles.head}>
            <span className={styles.name}>{skill.name}</span>
            <span className={styles.pct}>{skill.percent}%</span>
          </div>
          <div className={styles.bar}>
            <div className={styles.barFill} style={{ width: `${skill.percent}%` }} />
          </div>
          <ul className={styles.evidenceList}>
            {skill.evidence.map((item) => (
              <li key={item.text}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.text}
                  <span className={styles.arrow}>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
