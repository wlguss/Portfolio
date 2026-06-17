import { useEffect } from 'react';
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
  Rocket,
  Server,
  ShieldCheck,
  TerminalSquare,
} from 'lucide-react';
import heroImage from './assets/aws-hero.png';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

const metrics = [
  { value: '12+', label: 'Production Projects' },
  { value: '99.9%', label: 'Availability Target' },
  { value: '35%', label: 'Infra Cost Reduced' },
  { value: '4.8s', label: 'Build to Deploy' },
];

const skills = [
  {
    title: 'Cloud Platform',
    icon: Cloud,
    items: ['AWS ECS', 'Lambda', 'VPC', 'CloudFront', 'Route 53', 'S3'],
  },
  {
    title: 'Backend',
    icon: Server,
    items: ['Node.js', 'NestJS', 'Spring Boot', 'REST API', 'GraphQL', 'Auth'],
  },
  {
    title: 'Data',
    icon: Database,
    items: ['PostgreSQL', 'DynamoDB', 'Redis', 'OpenSearch', 'RDS', 'ETL'],
  },
  {
    title: 'DevOps',
    icon: TerminalSquare,
    items: ['Docker', 'Terraform', 'GitHub Actions', 'CI/CD', 'CloudWatch', 'IaC'],
  },
];

const projects = [
  {
    title: 'Serverless Order Platform',
    type: 'Commerce Backend',
    summary:
      'Lambda, API Gateway, DynamoDB, EventBridge로 주문 이벤트를 분리하고 피크 트래픽에서도 안정적인 결제 흐름을 유지했습니다.',
    tags: ['AWS Lambda', 'DynamoDB', 'EventBridge', 'Stripe'],
    impact: '월 180만 건 이벤트 처리',
  },
  {
    title: 'Realtime Analytics Dashboard',
    type: 'SaaS Observability',
    summary:
      'Kinesis와 OpenSearch 기반 로그 파이프라인을 구축해 운영 지표, 장애 알림, 고객별 사용량 분석을 하나의 콘솔로 통합했습니다.',
    tags: ['Kinesis', 'OpenSearch', 'React', 'CloudWatch'],
    impact: 'MTTR 42% 단축',
  },
  {
    title: 'Multi Region Media Delivery',
    type: 'Content Platform',
    summary:
      'S3, CloudFront, Lambda@Edge를 활용해 글로벌 정적 자산 배포 구조를 만들고 캐시 전략과 이미지 최적화를 자동화했습니다.',
    tags: ['S3', 'CloudFront', 'Lambda@Edge', 'Terraform'],
    impact: 'LCP 58% 개선',
  },
  {
    title: 'Containerized B2B API',
    type: 'Enterprise Integration',
    summary:
      'ECS Fargate와 RDS Proxy로 멀티 테넌트 API를 운영하고 배포, 시크릿, 모니터링을 코드화했습니다.',
    tags: ['ECS Fargate', 'RDS', 'ALB', 'Secrets Manager'],
    impact: '무중단 배포 정착',
  },
];

const architectureSteps = [
  ['Edge', 'Route 53, CloudFront, WAF로 보안과 전송 성능을 먼저 확보합니다.'],
  ['Compute', 'ECS Fargate와 Lambda를 워크로드 특성에 맞게 혼합합니다.'],
  ['Data', 'RDS, DynamoDB, Redis를 읽기 패턴과 일관성 요구에 따라 배치합니다.'],
  ['Ops', 'CloudWatch, X-Ray, GitHub Actions, Terraform으로 운영 반복성을 높입니다.'],
];

const experiences = [
  {
    role: 'Cloud Backend Developer',
    company: 'Fintech Product Team',
    period: '2024 - Present',
    details: ['결제/정산 API 설계', 'ECS 기반 서비스 운영', '장애 대응 자동화와 비용 최적화'],
  },
  {
    role: 'Full Stack Engineer',
    company: 'B2B SaaS Startup',
    period: '2022 - 2024',
    details: ['React 관리자 콘솔 개발', 'NestJS API 모듈화', 'CI/CD와 IaC 표준화'],
  },
  {
    role: 'Software Engineer',
    company: 'Platform Lab',
    period: '2020 - 2022',
    details: ['데이터 수집 파이프라인', 'PostgreSQL 성능 튜닝', '서비스 모니터링 체계 구축'],
  },
];

const certifications = [
  'AWS Certified Solutions Architect - Associate',
  'AWS Certified Developer - Associate',
  'CKA 또는 Kubernetes 실무 경험',
  '정보처리기사 또는 CS 기본 역량',
];

function App() {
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
  }, []);

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="AWS developer portfolio home">
          <span className="brand-mark">
            <Cloud size={19} />
          </span>
          <span>Cloud Portfolio</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <details className="mobile-nav">
          <summary aria-label="Open navigation">
            <Menu size={20} />
          </summary>
          <div>
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        </details>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow">AWS Cloud Developer</p>
            <h1>안정적인 클라우드 제품을 설계하고 끝까지 운영하는 개발자</h1>
            <p className="hero-description">
              백엔드, 인프라, 관측 가능성, 배포 자동화를 하나의 제품 경험으로 연결합니다.
              복잡한 AWS 아키텍처를 단순하고 확장 가능한 서비스로 만드는 데 집중합니다.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">
                프로젝트 보기
                <ArrowUpRight size={18} />
              </a>
              <a className="secondary-button" href="#contact">
                연락하기
              </a>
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

        <section className="section-wrap split-section" id="about">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">About</p>
            <h2>개발과 운영의 경계를 좁히는 사람</h2>
          </div>
          <div className="about-panel" data-reveal>
            <p>
              저는 요구사항을 API, 데이터 모델, 인프라, 배포 파이프라인으로 번역하는 일을 즐깁니다.
              서비스가 커질수록 중요한 것은 화려한 기술보다 예측 가능한 구조, 빠른 피드백,
              장애를 좁게 가두는 설계라고 믿습니다.
            </p>
            <div className="about-grid">
              <span><CheckCircle2 size={17} /> 장애 복구 시나리오 문서화</span>
              <span><CheckCircle2 size={17} /> 비용과 성능을 함께 보는 설계</span>
              <span><CheckCircle2 size={17} /> 배포 자동화와 롤백 전략</span>
              <span><CheckCircle2 size={17} /> 팀이 읽기 쉬운 코드와 ADR</span>
            </div>
          </div>
        </section>

        <section className="section-wrap" id="skills">
          <div className="section-heading center" data-reveal>
            <p className="eyebrow">Skills</p>
            <h2>제품을 배포하고 운영하기 위한 핵심 스택</h2>
          </div>
          <div className="skill-grid">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <article className="skill-card" key={skill.title} data-reveal style={{ transitionDelay: `${index * 80}ms` }}>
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

        <section className="section-wrap projects-section" id="projects">
          <div className="section-heading center" data-reveal>
            <p className="eyebrow">Projects</p>
            <h2>프로젝트 카드 중심의 대표 작업</h2>
            <p>
              카드마다 문제, 사용 기술, 성과를 바로 적을 수 있게 구성했습니다.
              실제 링크가 생기면 GitHub와 데모 버튼만 연결하면 됩니다.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title} data-reveal style={{ transitionDelay: `${index * 90}ms` }}>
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
                  <a href="#contact" aria-label={`${project.title} 문의하기`}>
                    자세히
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap architecture" id="architecture">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Architecture</p>
            <h2>AWS 기반 서비스 설계 방식</h2>
            <p>모든 프로젝트에 공통으로 적용할 수 있는 클라우드 설계 관점을 정리했습니다.</p>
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

        <section className="section-wrap split-section" id="experience">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">Experience</p>
            <h2>경력과 역할</h2>
          </div>
          <div className="timeline">
            {experiences.map((item, index) => (
              <article className="timeline-item" key={item.role} data-reveal style={{ transitionDelay: `${index * 90}ms` }}>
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

        <section className="section-wrap credential-section" id="certifications">
          <div className="section-heading center" data-reveal>
            <p className="eyebrow">Certifications</p>
            <h2>신뢰도를 보강하는 자격과 학습 이력</h2>
          </div>
          <div className="credential-grid">
            {certifications.map((cert, index) => (
              <div className="credential-card" key={cert} data-reveal style={{ transitionDelay: `${index * 80}ms` }}>
                <Award size={22} />
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-card" data-reveal>
            <div>
              <p className="eyebrow">Contact</p>
              <h2>함께 안정적인 클라우드 제품을 만들 준비가 되어 있습니다.</h2>
              <p>
                채용, 협업, 코드 리뷰, AWS 아키텍처 개선 제안 모두 환영합니다.
                아래 링크는 실제 계정으로 교체해서 사용하세요.
              </p>
            </div>
            <div className="contact-links">
              <a href="mailto:developer@example.com">
                <Mail size={19} />
                developer@example.com
              </a>
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                <Github size={19} />
                GitHub
              </a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                <Linkedin size={19} />
                LinkedIn
              </a>
            </div>
          </div>
        </section>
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

export default App;
