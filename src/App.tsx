import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  Github,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Network,
  Plus,
  Rocket,
  Save,
  Server,
  ShieldCheck,
  TerminalSquare,
  Trash2,
} from 'lucide-react';
import heroImage from './assets/aws-hero.png';

type PageId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'architecture'
  | 'experience'
  | 'certifications'
  | 'contact'
  | 'editor';

type Project = {
  id: string;
  title: string;
  type: string;
  summary: string;
  tags: string[];
  impact: string;
  link: string;
};

type SkillGroup = {
  id: string;
  title: string;
  items: string[];
};

type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  details: string[];
};

type Certification = {
  id: string;
  name: string;
};

type Profile = {
  name: string;
  role: string;
  headline: string;
  intro: string;
  about: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
};

type PortfolioData = {
  profile: Profile;
  projects: Project[];
  skills: SkillGroup[];
  experiences: Experience[];
  certifications: Certification[];
};

const storageKey = 'aws-portfolio-content-v1';

const navItems: { label: string; page: PageId }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Skills', page: 'skills' },
  { label: 'Projects', page: 'projects' },
  { label: 'Architecture', page: 'architecture' },
  { label: 'Experience', page: 'experience' },
  { label: 'Certifications', page: 'certifications' },
  { label: 'Contact', page: 'contact' },
  { label: 'Editor', page: 'editor' },
];

const metrics = [
  { value: '12+', label: 'Production Projects' },
  { value: '99.9%', label: 'Availability Target' },
  { value: '35%', label: 'Infra Cost Reduced' },
  { value: '4.8s', label: 'Build to Deploy' },
];

const defaultData: PortfolioData = {
  profile: {
    name: '홍길동',
    role: 'AWS Cloud Developer',
    headline: '안정적인 클라우드 제품을 설계하고 끝까지 운영하는 개발자',
    intro:
      '백엔드, 인프라, 관측 가능성, 배포 자동화를 하나의 제품 경험으로 연결합니다. 복잡한 AWS 아키텍처를 단순하고 확장 가능한 서비스로 만드는 데 집중합니다.',
    about:
      '요구사항을 API, 데이터 모델, 인프라, 배포 파이프라인으로 번역하는 일을 좋아합니다. 서비스가 커질수록 중요한 것은 화려한 기술보다 예측 가능한 구조, 빠른 피드백, 장애를 좁게 가두는 설계라고 믿습니다.',
    email: 'developer@example.com',
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/',
    location: 'Seoul, Korea',
  },
  projects: [
    {
      id: 'project-1',
      title: 'Serverless Order Platform',
      type: 'Commerce Backend',
      summary:
        'Lambda, API Gateway, DynamoDB, EventBridge로 주문 이벤트를 분리하고 피크 트래픽에서도 안정적인 결제 흐름을 유지했습니다.',
      tags: ['AWS Lambda', 'DynamoDB', 'EventBridge', 'Stripe'],
      impact: '월 180만 건 이벤트 처리',
      link: 'https://github.com/',
    },
    {
      id: 'project-2',
      title: 'Realtime Analytics Dashboard',
      type: 'SaaS Observability',
      summary:
        'Kinesis와 OpenSearch 기반 로그 파이프라인을 구축해 운영 지표, 장애 알림, 고객별 사용량 분석을 하나의 콘솔로 통합했습니다.',
      tags: ['Kinesis', 'OpenSearch', 'React', 'CloudWatch'],
      impact: 'MTTR 42% 단축',
      link: 'https://github.com/',
    },
    {
      id: 'project-3',
      title: 'Multi Region Media Delivery',
      type: 'Content Platform',
      summary:
        'S3, CloudFront, Lambda@Edge를 활용해 글로벌 정적 자산 배포 구조를 만들고 캐시 전략과 이미지 최적화를 자동화했습니다.',
      tags: ['S3', 'CloudFront', 'Lambda@Edge', 'Terraform'],
      impact: 'LCP 58% 개선',
      link: 'https://github.com/',
    },
    {
      id: 'project-4',
      title: 'Containerized B2B API',
      type: 'Enterprise Integration',
      summary:
        'ECS Fargate와 RDS Proxy로 멀티 테넌트 API를 운영하고 배포, 시크릿, 모니터링을 코드화했습니다.',
      tags: ['ECS Fargate', 'RDS', 'ALB', 'Secrets Manager'],
      impact: '무중단 배포 정착',
      link: 'https://github.com/',
    },
  ],
  skills: [
    { id: 'skill-1', title: 'Cloud Platform', items: ['AWS ECS', 'Lambda', 'VPC', 'CloudFront', 'Route 53', 'S3'] },
    { id: 'skill-2', title: 'Backend', items: ['Node.js', 'NestJS', 'Spring Boot', 'REST API', 'GraphQL', 'Auth'] },
    { id: 'skill-3', title: 'Data', items: ['PostgreSQL', 'DynamoDB', 'Redis', 'OpenSearch', 'RDS', 'ETL'] },
    { id: 'skill-4', title: 'DevOps', items: ['Docker', 'Terraform', 'GitHub Actions', 'CI/CD', 'CloudWatch', 'IaC'] },
  ],
  experiences: [
    {
      id: 'exp-1',
      role: 'Cloud Backend Developer',
      company: 'Fintech Product Team',
      period: '2024 - Present',
      details: ['결제/정산 API 설계', 'ECS 기반 서비스 운영', '장애 대응 자동화와 비용 최적화'],
    },
    {
      id: 'exp-2',
      role: 'Full Stack Engineer',
      company: 'B2B SaaS Startup',
      period: '2022 - 2024',
      details: ['React 관리자 콘솔 개발', 'NestJS API 모듈화', 'CI/CD와 IaC 표준화'],
    },
  ],
  certifications: [
    { id: 'cert-1', name: 'AWS Certified Solutions Architect - Associate' },
    { id: 'cert-2', name: 'AWS Certified Developer - Associate' },
    { id: 'cert-3', name: 'CKA 또는 Kubernetes 실무 경험' },
  ],
};

const architectureSteps = [
  ['Edge', 'Route 53, CloudFront, WAF로 보안과 전송 성능을 먼저 확보합니다.'],
  ['Compute', 'ECS Fargate와 Lambda를 워크로드 특성에 맞게 혼합합니다.'],
  ['Data', 'RDS, DynamoDB, Redis를 읽기 패턴과 일관성 요구에 따라 배치합니다.'],
  ['Ops', 'CloudWatch, X-Ray, GitHub Actions, Terraform으로 운영 반복성을 높입니다.'],
];

const skillIcons = [Cloud, Server, Database, TerminalSquare];

const makeId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;

const splitLines = (value: string) =>
  value
    .split(/\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);

function readStoredData(): PortfolioData {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? { ...defaultData, ...JSON.parse(raw) } : defaultData;
  } catch {
    return defaultData;
  }
}

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '');
  return navItems.some((item) => item.page === hash) ? (hash as PageId) : 'home';
}

function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [portfolio, setPortfolio] = useState<PortfolioData>(readStoredData);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(portfolio));
  }, [portfolio]);

  useEffect(() => {
    window.location.hash = activePage;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: '0px 0px -80px 0px' },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [activePage, portfolio]);

  const pageTitle = useMemo(() => navItems.find((item) => item.page === activePage)?.label ?? 'Home', [activePage]);

  const navigate = (page: PageId) => setActivePage(page);

  return (
    <div className="app-shell">
      <header className="site-header">
        <button className="brand" onClick={() => navigate('home')} aria-label="AWS developer portfolio home">
          <span className="brand-mark">
            <Cloud size={19} />
          </span>
          <span>Cloud Portfolio</span>
        </button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.page}
              className={activePage === item.page ? 'is-active' : ''}
              onClick={() => navigate(item.page)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <details className="mobile-nav">
          <summary aria-label="Open navigation">
            <Menu size={20} />
          </summary>
          <div>
            {navItems.map((item) => (
              <button key={item.page} onClick={() => navigate(item.page)}>
                {item.label}
              </button>
            ))}
          </div>
        </details>
      </header>

      <main className="page-main" aria-label={`${pageTitle} page`}>
        {activePage === 'home' && <HomePage portfolio={portfolio} navigate={navigate} />}
        {activePage === 'about' && <AboutPage portfolio={portfolio} />}
        {activePage === 'skills' && <SkillsPage skills={portfolio.skills} />}
        {activePage === 'projects' && <ProjectsPage projects={portfolio.projects} />}
        {activePage === 'architecture' && <ArchitecturePage />}
        {activePage === 'experience' && <ExperiencePage experiences={portfolio.experiences} />}
        {activePage === 'certifications' && <CertificationsPage certifications={portfolio.certifications} />}
        {activePage === 'contact' && <ContactPage profile={portfolio.profile} />}
        {activePage === 'editor' && <EditorPage portfolio={portfolio} setPortfolio={setPortfolio} />}
      </main>

      <footer className="site-footer">
        <span>Built with React, TypeScript, Vite and AWS-first thinking.</span>
        <div>
          <Code2 size={17} />
          <Network size={17} />
          <ShieldCheck size={17} />
          <Layers3 size={17} />
        </div>
      </footer>
    </div>
  );
}

function HomePage({ portfolio, navigate }: { portfolio: PortfolioData; navigate: (page: PageId) => void }) {
  return (
    <>
      <section className="hero section-wrap page-section">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow">{portfolio.profile.role}</p>
          <h1>{portfolio.profile.headline}</h1>
          <p className="hero-description">{portfolio.profile.intro}</p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => navigate('projects')}>
              프로젝트 보기
              <ArrowUpRight size={18} />
            </button>
            <button className="secondary-button" onClick={() => navigate('editor')}>
              내용 추가하기
            </button>
          </div>
        </div>
        <div className="hero-visual" data-reveal>
          <img src={heroImage} alt="Dark blue cloud infrastructure dashboard visualization" />
        </div>
      </section>

      <section className="metrics-strip section-wrap" aria-label="Portfolio metrics">
        {metrics.map((metric, index) => (
          <div key={metric.label} data-reveal style={{ transitionDelay: `${index * 70}ms` }}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </section>

      <section className="section-wrap projects-section">
        <div className="section-heading center" data-reveal>
          <p className="eyebrow">Featured</p>
          <h2>대표 프로젝트 미리보기</h2>
        </div>
        <ProjectGrid projects={portfolio.projects.slice(0, 2)} />
      </section>
    </>
  );
}

function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <section className="section-wrap page-hero" data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </section>
  );
}

function AboutPage({ portfolio }: { portfolio: PortfolioData }) {
  return (
    <>
      <PageHero eyebrow="About" title={`${portfolio.profile.name}의 일하는 방식`} description={portfolio.profile.about} />
      <section className="section-wrap split-section">
        <div className="section-heading" data-reveal>
          <h2>개발과 운영의 경계를 좁히는 사람</h2>
        </div>
        <div className="about-panel" data-reveal>
          <p>{portfolio.profile.intro}</p>
          <div className="about-grid">
            <span><CheckCircle2 size={17} /> 장애 복구 시나리오 문서화</span>
            <span><CheckCircle2 size={17} /> 비용과 성능을 함께 보는 설계</span>
            <span><CheckCircle2 size={17} /> 배포 자동화와 롤백 전략</span>
            <span><CheckCircle2 size={17} /> 팀이 읽기 쉬운 코드와 ADR</span>
          </div>
        </div>
      </section>
    </>
  );
}

function SkillsPage({ skills }: { skills: SkillGroup[] }) {
  return (
    <>
      <PageHero eyebrow="Skills" title="제품을 배포하고 운영하기 위한 핵심 스택" />
      <section className="section-wrap">
        <div className="skill-grid">
          {skills.map((skill, index) => {
            const Icon = skillIcons[index % skillIcons.length];
            return (
              <article className="skill-card" key={skill.id} data-reveal style={{ transitionDelay: `${index * 80}ms` }}>
                <Icon size={25} />
                <h3>{skill.title}</h3>
                <div>
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}

function ProjectsPage({ projects }: { projects: Project[] }) {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="프로젝트 카드 중심의 대표 작업"
        description="문제, 사용 기술, 성과, 링크를 카드 단위로 정리했습니다."
      />
      <section className="section-wrap projects-section">
        <ProjectGrid projects={projects} />
      </section>
    </>
  );
}

function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="project-grid">
      {projects.map((project, index) => (
        <article className="project-card" key={project.id} data-reveal style={{ transitionDelay: `${index * 90}ms` }}>
          <div className="project-topline">
            <span>{project.type}</span>
            <Rocket size={20} />
          </div>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <div className="tag-row">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className="project-footer">
            <strong>{project.impact}</strong>
            <a href={project.link || '#contact'} target={project.link ? '_blank' : undefined} rel="noreferrer">
              자세히
              <ArrowUpRight size={16} />
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

function ArchitecturePage() {
  return (
    <>
      <PageHero
        eyebrow="Architecture"
        title="AWS 기반 서비스 설계 방식"
        description="모든 프로젝트에 공통으로 적용할 수 있는 클라우드 설계 관점을 정리했습니다."
      />
      <section className="section-wrap architecture">
        <div className="section-heading" data-reveal>
          <h2>확장 가능한 구조를 먼저 생각합니다.</h2>
          <p>엣지, 컴퓨트, 데이터, 운영을 분리해서 병목과 장애 범위를 작게 유지합니다.</p>
        </div>
        <div className="architecture-map" data-reveal>
          {architectureSteps.map(([title, description], index) => (
            <div className="arch-node" key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function ExperiencePage({ experiences }: { experiences: Experience[] }) {
  return (
    <>
      <PageHero eyebrow="Experience" title="경력과 역할" />
      <section className="section-wrap split-section">
        <div className="section-heading" data-reveal>
          <h2>서비스를 만들고 운영하며 쌓은 이력</h2>
        </div>
        <div className="timeline">
          {experiences.map((item, index) => (
            <article className="timeline-item" key={item.id} data-reveal style={{ transitionDelay: `${index * 90}ms` }}>
              <div>
                <BriefcaseBusiness size={20} />
              </div>
              <div>
                <span>{item.period}</span>
                <h3>{item.role}</h3>
                <p>{item.company}</p>
                <ul>
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function CertificationsPage({ certifications }: { certifications: Certification[] }) {
  return (
    <>
      <PageHero eyebrow="Certifications" title="신뢰도를 보강하는 자격과 학습 이력" />
      <section className="section-wrap credential-section">
        <div className="credential-grid">
          {certifications.map((cert, index) => (
            <div className="credential-card" key={cert.id} data-reveal style={{ transitionDelay: `${index * 80}ms` }}>
              <Award size={22} />
              <span>{cert.name}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function ContactPage({ profile }: { profile: Profile }) {
  return (
    <>
      <PageHero eyebrow="Contact" title="함께 안정적인 클라우드 제품을 만들 준비가 되어 있습니다." />
      <section className="section-wrap contact-section">
        <div className="contact-card" data-reveal>
          <div>
            <p className="eyebrow">{profile.location}</p>
            <h2>{profile.name}</h2>
            <p>채용, 협업, 코드 리뷰, AWS 아키텍처 개선 제안 모두 환영합니다.</p>
          </div>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>
              <Mail size={19} />
              {profile.email}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={19} />
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={19} />
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function EditorPage({
  portfolio,
  setPortfolio,
}: {
  portfolio: PortfolioData;
  setPortfolio: React.Dispatch<React.SetStateAction<PortfolioData>>;
}) {
  const [projectDraft, setProjectDraft] = useState({
    title: '',
    type: '',
    summary: '',
    tags: '',
    impact: '',
    link: '',
  });
  const [skillDraft, setSkillDraft] = useState({ title: '', items: '' });
  const [experienceDraft, setExperienceDraft] = useState({ role: '', company: '', period: '', details: '' });
  const [certDraft, setCertDraft] = useState('');

  const updateProfile = (field: keyof Profile, value: string) => {
    setPortfolio((current) => ({
      ...current,
      profile: { ...current.profile, [field]: value },
    }));
  };

  const addProject = () => {
    if (!projectDraft.title.trim()) return;
    setPortfolio((current) => ({
      ...current,
      projects: [
        ...current.projects,
        {
          id: makeId('project'),
          title: projectDraft.title.trim(),
          type: projectDraft.type.trim() || 'Project',
          summary: projectDraft.summary.trim(),
          tags: splitLines(projectDraft.tags),
          impact: projectDraft.impact.trim(),
          link: projectDraft.link.trim(),
        },
      ],
    }));
    setProjectDraft({ title: '', type: '', summary: '', tags: '', impact: '', link: '' });
  };

  const addSkill = () => {
    if (!skillDraft.title.trim()) return;
    setPortfolio((current) => ({
      ...current,
      skills: [...current.skills, { id: makeId('skill'), title: skillDraft.title.trim(), items: splitLines(skillDraft.items) }],
    }));
    setSkillDraft({ title: '', items: '' });
  };

  const addExperience = () => {
    if (!experienceDraft.role.trim()) return;
    setPortfolio((current) => ({
      ...current,
      experiences: [
        ...current.experiences,
        {
          id: makeId('exp'),
          role: experienceDraft.role.trim(),
          company: experienceDraft.company.trim(),
          period: experienceDraft.period.trim(),
          details: splitLines(experienceDraft.details),
        },
      ],
    }));
    setExperienceDraft({ role: '', company: '', period: '', details: '' });
  };

  const addCertification = () => {
    if (!certDraft.trim()) return;
    setPortfolio((current) => ({
      ...current,
      certifications: [...current.certifications, { id: makeId('cert'), name: certDraft.trim() }],
    }));
    setCertDraft('');
  };

  const removeItem = (collection: keyof Omit<PortfolioData, 'profile'>, id: string) => {
    setPortfolio((current) => ({
      ...current,
      [collection]: current[collection].filter((item) => item.id !== id),
    }));
  };

  const resetData = () => setPortfolio(defaultData);

  return (
    <>
      <PageHero
        eyebrow="Editor"
        title="웹에서 직접 내용을 추가해 포트폴리오 구성하기"
        description="입력한 내용은 이 브라우저의 localStorage에 자동 저장됩니다. 새로고침해도 유지됩니다."
      />

      <section className="section-wrap editor-layout">
        <div className="editor-panel" data-reveal>
          <div className="editor-heading">
            <h2>기본 정보</h2>
            <Save size={22} />
          </div>
          <div className="form-grid">
            <Field label="이름" value={portfolio.profile.name} onChange={(value) => updateProfile('name', value)} />
            <Field label="역할" value={portfolio.profile.role} onChange={(value) => updateProfile('role', value)} />
            <Field label="이메일" value={portfolio.profile.email} onChange={(value) => updateProfile('email', value)} />
            <Field label="위치" value={portfolio.profile.location} onChange={(value) => updateProfile('location', value)} />
            <Field label="GitHub URL" value={portfolio.profile.github} onChange={(value) => updateProfile('github', value)} />
            <Field label="LinkedIn URL" value={portfolio.profile.linkedin} onChange={(value) => updateProfile('linkedin', value)} />
          </div>
          <Field label="헤드라인" value={portfolio.profile.headline} onChange={(value) => updateProfile('headline', value)} />
          <TextArea label="소개 문구" value={portfolio.profile.intro} onChange={(value) => updateProfile('intro', value)} />
          <TextArea label="About 본문" value={portfolio.profile.about} onChange={(value) => updateProfile('about', value)} />
        </div>

        <div className="editor-panel" data-reveal>
          <div className="editor-heading">
            <h2>프로젝트 추가</h2>
            <Plus size={22} />
          </div>
          <div className="form-grid">
            <Field label="프로젝트명" value={projectDraft.title} onChange={(value) => setProjectDraft({ ...projectDraft, title: value })} />
            <Field label="분류" value={projectDraft.type} onChange={(value) => setProjectDraft({ ...projectDraft, type: value })} />
            <Field label="성과" value={projectDraft.impact} onChange={(value) => setProjectDraft({ ...projectDraft, impact: value })} />
            <Field label="링크" value={projectDraft.link} onChange={(value) => setProjectDraft({ ...projectDraft, link: value })} />
          </div>
          <TextArea label="요약" value={projectDraft.summary} onChange={(value) => setProjectDraft({ ...projectDraft, summary: value })} />
          <TextArea label="기술 태그" helper="쉼표 또는 줄바꿈으로 구분" value={projectDraft.tags} onChange={(value) => setProjectDraft({ ...projectDraft, tags: value })} />
          <button className="editor-action" onClick={addProject}>
            <Plus size={18} />
            프로젝트 추가
          </button>
          <EditableList items={portfolio.projects.map((item) => ({ id: item.id, title: item.title }))} onRemove={(id) => removeItem('projects', id)} />
        </div>

        <div className="editor-panel" data-reveal>
          <div className="editor-heading">
            <h2>기술 스택 추가</h2>
            <Plus size={22} />
          </div>
          <Field label="그룹명" value={skillDraft.title} onChange={(value) => setSkillDraft({ ...skillDraft, title: value })} />
          <TextArea label="기술 목록" helper="쉼표 또는 줄바꿈으로 구분" value={skillDraft.items} onChange={(value) => setSkillDraft({ ...skillDraft, items: value })} />
          <button className="editor-action" onClick={addSkill}>
            <Plus size={18} />
            기술 스택 추가
          </button>
          <EditableList items={portfolio.skills.map((item) => ({ id: item.id, title: item.title }))} onRemove={(id) => removeItem('skills', id)} />
        </div>

        <div className="editor-panel" data-reveal>
          <div className="editor-heading">
            <h2>경력 추가</h2>
            <Plus size={22} />
          </div>
          <div className="form-grid">
            <Field label="역할" value={experienceDraft.role} onChange={(value) => setExperienceDraft({ ...experienceDraft, role: value })} />
            <Field label="회사" value={experienceDraft.company} onChange={(value) => setExperienceDraft({ ...experienceDraft, company: value })} />
            <Field label="기간" value={experienceDraft.period} onChange={(value) => setExperienceDraft({ ...experienceDraft, period: value })} />
          </div>
          <TextArea label="주요 업무" helper="쉼표 또는 줄바꿈으로 구분" value={experienceDraft.details} onChange={(value) => setExperienceDraft({ ...experienceDraft, details: value })} />
          <button className="editor-action" onClick={addExperience}>
            <Plus size={18} />
            경력 추가
          </button>
          <EditableList items={portfolio.experiences.map((item) => ({ id: item.id, title: item.role }))} onRemove={(id) => removeItem('experiences', id)} />
        </div>

        <div className="editor-panel" data-reveal>
          <div className="editor-heading">
            <h2>자격/학습 추가</h2>
            <Plus size={22} />
          </div>
          <Field label="자격 또는 학습 이력" value={certDraft} onChange={setCertDraft} />
          <button className="editor-action" onClick={addCertification}>
            <Plus size={18} />
            항목 추가
          </button>
          <EditableList items={portfolio.certifications.map((item) => ({ id: item.id, title: item.name }))} onRemove={(id) => removeItem('certifications', id)} />
        </div>

        <div className="editor-panel editor-danger" data-reveal>
          <div className="editor-heading">
            <h2>초기화</h2>
            <Trash2 size={22} />
          </div>
          <p>현재 브라우저에 저장된 포트폴리오 내용을 예시 데이터로 되돌립니다.</p>
          <button className="editor-action danger" onClick={resetData}>
            <Trash2 size={18} />
            예시 데이터로 초기화
          </button>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function TextArea({
  label,
  helper,
  value,
  onChange,
}: {
  label: string;
  helper?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <textarea value={value} onChange={(event) => onChange(event.target.value)} />
      {helper && <small>{helper}</small>}
    </label>
  );
}

function EditableList({ items, onRemove }: { items: { id: string; title: string }[]; onRemove: (id: string) => void }) {
  return (
    <div className="editable-list">
      {items.map((item) => (
        <div key={item.id}>
          <span>{item.title}</span>
          <button onClick={() => onRemove(item.id)} aria-label={`${item.title} 삭제`}>
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
