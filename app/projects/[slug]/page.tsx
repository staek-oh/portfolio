import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getAllProjectSlugs, getProjectBySlug } from '@/lib/projects';
import styles from './page.module.css';

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className={styles.wrapper}>
      <Link href="/" className={styles.back}>
        ← 목록으로
      </Link>

      <div className={styles.metaRow}>
        <span
          className={`${styles.tag} ${
            project.tagColor === 'amber' ? styles.tagAmber : styles.tagTeal
          }`}
        >
          {project.tag}
        </span>
        <span className={styles.status}>{project.status}</span>
      </div>

      <h1 className={styles.title}>{project.title}</h1>
      <div className={styles.stackRow}>{project.techStack.join(' · ')}</div>

      <div className={styles.content}>
        <MDXRemote source={project.content} />
      </div>
    </div>
  );
}
