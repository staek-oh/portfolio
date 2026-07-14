import { Sidebar } from '@/components/Sidebar';
import { SkillsSection } from '@/components/SkillsSection';
import { ProjectsGrid } from '@/components/ProjectsGrid';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.app}>
      <Sidebar />

      <main className={styles.contentPanel}>
        <section>
          <div className={styles.panelHeader}>// PROFICIENCY</div>
          <SkillsSection />
        </section>

        <section className={styles.projectsSection}>
          <div className={styles.panelHeader}>// PROJECTS — 4</div>
          <ProjectsGrid />
        </section>
      </main>
    </div>
  );
}
