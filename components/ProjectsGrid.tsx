import Link from 'next/link';
import { getAllProjects } from '@/lib/projects';
import styles from './ProjectsGrid.module.css';

export function ProjectsGrid() {
  const projects = getAllProjects();

  return (
    <div className={styles.grid}>
      {projects.map((project) => (
        <Link key={project.slug} href={`/projects/${project.slug}`} className={styles.card}>
          <div className={styles.cardTop}>
            <span
              className={`${styles.tag} ${
                project.tagColor === 'amber' ? styles.tagAmber : styles.tagTeal
              }`}
            >
              {project.tag}
            </span>
            <span className={styles.status}>{project.status}</span>
          </div>
          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.summary}>{project.summary}</p>
          <div className={styles.stackRow}>{project.techStack.join(' · ')}</div>
          <div className={styles.viewLink}>자세히 보기 →</div>
        </Link>
      ))}
    </div>
  );
}
