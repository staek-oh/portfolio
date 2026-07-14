import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const PROJECTS_DIR = path.join(process.cwd(), 'content', 'projects');

export type ProjectMeta = {
  title: string;
  slug: string;
  tag: string;
  tagColor: 'amber' | 'teal';
  status: string;
  techStack: string[];
  summary: string;
};

export type Project = ProjectMeta & {
  content: string;
};

function readProjectFile(filename: string): Project {
  const filePath = path.join(PROJECTS_DIR, filename);
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(raw);

  return {
    ...(data as ProjectMeta),
    content,
  };
}

export function getAllProjects(): Project[] {
  const filenames = fs.readdirSync(PROJECTS_DIR).filter((f) => f.endsWith('.mdx'));
  return filenames.map(readProjectFile);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return getAllProjects().map((p) => p.slug);
}
