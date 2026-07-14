# 포트폴리오 사이트

## 목적
취업 지원 + 프리랜서 신뢰도용 개인 포트폴리오. 완전 정적 사이트 (백엔드/DB 없음).

## 스택
- Next.js 15 (App Router), TypeScript
- 프로젝트 콘텐츠: MDX (content/projects/*.mdx) + gray-matter + next-mdx-remote/rsc
- 스타일: 순수 CSS (CSS Modules), Tailwind 미사용
- 배포: Vercel 무료 호스팅 예정

## 구조
app/
  page.tsx                  # 홈 (사이드바 + 숙련도 + 프로젝트 2x2)
  projects/[slug]/page.tsx  # 프로젝트 상세 (generateStaticParams로 전부 정적 생성)
data/skills.ts              # 숙련도 %, 근거 불릿(링크 포함) 데이터
content/projects/*.mdx      # 프로젝트별 frontmatter + 본문
components/                 # Sidebar, SkillsSection, ProjectsGrid
lib/projects.ts             # MDX 파싱 유틸

## 디자인 토큰 (app/globals.css)
- 배경: --bg #0A0E17 (딥 잉크 네이비)
- 악센트: --amber #E8A33D, --teal #4FD1C5
- 폰트: Space Grotesk(제목) / Inter(본문) / JetBrains Mono(스택·라벨·메타)

## 아직 채워야 할 것
- [이름], [한 줄 소개], 사진 (components/Sidebar.tsx의 photoFrame)
- data/skills.ts의 href: '#' → 실제 기술 블로그 글 URL
- content/projects/project-2~4.mdx → 실제 프로젝트 내용
- GitHub / 이메일 연락처 링크

## 명령어
- npm run dev — 로컬 개발 서버
- npm run build — 정적 빌드 (프로젝트 상세 페이지 정적 생성 확인용)
