export type Evidence = {
  text: string;
  href: string;
};

export type Skill = {
  name: string;
  percent: number;
  color: 'amber' | 'teal';
  evidence: Evidence[];
};

// href는 실제 기술 블로그 글 URL로 교체하세요. 아직 글이 없으면 "#"으로 둡니다.
export const skills: Skill[] = [
  {
    name: 'Spring',
    percent: 60,
    color: 'amber',
    evidence: [
      { text: '@Transactional과 프록시의 원리를 이해하고 재시도 로직을 구현할 수 있습니다', href: '#' },
      { text: 'Bean 생명주기와 순환 참조 문제를 파악하고 해결한 경험이 있습니다', href: '#' },
      { text: 'AOP를 활용해 공통 로깅/트랜잭션 관심사를 분리해보았습니다', href: '#' },
    ],
  },
  {
    name: 'JPA / Hibernate',
    percent: 55,
    color: 'teal',
    evidence: [
      { text: 'Hibernate의 커넥션 풀 최적화를 통해 응답 속도를 개선한 경험이 있습니다', href: '#' },
      { text: 'N+1 문제의 발생 원인을 이해하고 fetch join으로 해결할 수 있습니다', href: '#' },
      { text: '영속성 컨텍스트와 1차 캐시의 동작 방식을 설명할 수 있습니다', href: '#' },
    ],
  },
  {
    name: 'MySQL',
    percent: 50,
    color: 'amber',
    evidence: [
      { text: '[근거 불릿을 입력하세요 — 예: 인덱스 구조와 실행 계획을 읽고 쿼리를 튜닝한 경험]', href: '#' },
      { text: '[근거 불릿을 입력하세요]', href: '#' },
    ],
  },
  {
    name: 'Redis',
    percent: 40,
    color: 'teal',
    evidence: [
      { text: '[근거 불릿을 입력하세요 — 예: 캐시 무효화 전략을 설계해본 경험]', href: '#' },
      { text: '[근거 불릿을 입력하세요]', href: '#' },
    ],
  },
  {
    name: 'Python',
    percent: 65,
    color: 'amber',
    evidence: [
      { text: '[근거 불릿을 입력하세요 — 예: LLM 파이프라인 자동화 스크립트 작성 경험]', href: '#' },
      { text: '[근거 불릿을 입력하세요]', href: '#' },
    ],
  },
  {
    name: 'Docker',
    percent: 35,
    color: 'teal',
    evidence: [
      { text: '[근거 불릿을 입력하세요 — 예: 멀티 스테이지 빌드로 이미지 용량 최적화]', href: '#' },
      { text: '[근거 불릿을 입력하세요]', href: '#' },
    ],
  },
];
