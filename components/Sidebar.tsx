import styles from './Sidebar.module.css';

const TECH_TAGS = ['Java', 'Spring', 'JPA', 'MySQL', 'Redis', 'Python', 'Docker'];

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.terminalLine}>$ whoami</div>

      <div className={styles.photoFrame}>
        <span>
          PHOTO
          <br />
          (사진 삽입 영역)
        </span>
      </div>

      <div>
        <h1 className={styles.name}>[이름]</h1>
        <p className={styles.role}>Backend Developer</p>
        <p className={styles.bio}>
          [한 줄~세 줄 소개 문구를 입력하세요. 예: 데이터 흐름과 시스템 구조를 설계하는 것을
          좋아하는 백엔드 개발자입니다. 안정적인 서비스와 명확한 코드를 지향합니다.]
        </p>
      </div>

      <div>
        <div className={styles.sectionLabel}>$ tech_stack</div>
        <div className={styles.techTags}>
          {TECH_TAGS.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>

      <div>
        <div className={styles.sectionLabel}>$ contact</div>
        <div className={styles.contactLinks}>
          <a href="#">github.com/[username]</a>
          <a href="#">[email]</a>
        </div>
      </div>

      <div className={styles.footer}>// 사이드바에 사진 · 소개 · 스택 · 연락처 고정</div>
    </aside>
  );
}
