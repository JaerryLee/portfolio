import { useLayoutEffect, useState } from 'react'
import { featured, other, type Locale } from './projects'
import { background, campus } from './profileContent'
import introduction from './introduction.json'
import { blogUrl } from './links'
import { Icon } from './Icons'
import ProjectCaseStudy from './ProjectCaseStudy'
import { BannerComparison, CitationExample } from './ProjectVisuals'
import './App.css'

const base = import.meta.env.BASE_URL
const locale: Locale = location.pathname.split('/').includes('en') ? 'en' : 'ko'
const ko = locale === 'ko'
const name = ko ? '이정재' : 'Jungjae Lee'
const email = 'jerrylee1516@gmail.com'
const projects = [...featured, ...other]
const newTab = { target: '_blank', rel: 'noopener noreferrer' }
const sectionLinks = [
  ['projects', ko ? '프로젝트' : 'Projects'],
  ['experience', ko ? '경력·학력' : 'Experience', ko ? '이력' : 'Career'],
  ['activities', ko ? '대학 활동' : 'Campus', ko ? '활동' : 'Campus'],
]

function Downloads() {
  return (
    <div className="downloads">
      <a
        href={base + 'downloads/resume.pdf'}
        download="이정재_이력서.pdf"
        aria-label={ko ? '이력서 PDF 다운로드' : 'Download résumé PDF in Korean'}
      >
        <Icon name="download" />
        {ko ? '이력서 PDF' : 'Résumé PDF'}
      </a>
      <a
        href={base + 'downloads/portfolio.pdf'}
        download="이정재_포트폴리오.pdf"
        aria-label={ko ? '포트폴리오 PDF 다운로드' : 'Download portfolio PDF in Korean'}
      >
        <Icon name="download" />
        {ko ? '포트폴리오 PDF' : 'Portfolio PDF'}
      </a>
      {!ko && <small>PDFs are in Korean.</small>}
    </div>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="name">
      <div>
        <h1 id="name">{name}</h1>
        <p className="job">AI / Backend Engineer</p>
      </div>
      <div>
        <p className="bio">
          {ko ? (
            <>
              NC AI에서 AI 문서 도구와 이미지 생성 서비스의 백엔드를 개발했습니다.
              <br /> AI 답변의 근거를 검증하고, 작업이 중단돼도 결과를 지키는 시스템을 만듭니다.
            </>
          ) : (
            'At NC AI, I built backends for document search and image generation. I focus on verifiable AI answers and keeping user work safe through failures.'
          )}
        </p>
        <Downloads />
        <div className="social">
          <a href={'mailto:' + email}>
            <Icon name="mail" />
            Email
          </a>
          <a href="https://github.com/JaerryLee" {...newTab}>
            <Icon name="github" />
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/jerrylee1516/" {...newTab}>
            <Icon name="linkedin" />
            LinkedIn
          </a>
          <a href={blogUrl + '/'} {...newTab}>
            <Icon name="blog" />
            {ko ? '기술 블로그' : 'Blog'}
          </a>
        </div>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section className="work" id="projects" aria-labelledby="featured">
      <h2 id="featured">{ko ? '대표 프로젝트' : 'Featured projects'}</h2>
      <div className="featured">
        {featured.map((project) => (
          <a
            className="card"
            key={project.id}
            href={'#project/' + project.id}
            aria-labelledby={project.id + '-title'}
            aria-describedby={project.id + '-intro'}
          >
            <div className={'cover ' + project.id}>
              {project.id === 'agp-wiki' ? (
                <CitationExample locale={locale} />
              ) : (
                <BannerComparison locale={locale} />
              )}
            </div>
            <div className="card-copy">
              <h3 id={project.id + '-title'}>
                {project.title}
                <Icon name="right" />
              </h3>
              <p id={project.id + '-intro'}>{project.description[locale]}</p>
              <div className="tech">{project.tech.join('  ·  ')}</div>
            </div>
          </a>
        ))}
      </div>
      <div className="cover-notes">
        <span>
          {ko
            ? 'Dainos Wiki 화면은 가상 문서로 재구성했습니다.'
            : 'Dainos Wiki example with a fictional document.'}
        </span>
        <span>
          {ko
            ? '배너 이미지 출처 · NC AI, VAETKI Commerce 공식 시연 영상'
            : 'Banner images from NC AI’s VAETKI Commerce demo.'}
        </span>
      </div>
      <h3 className="subhead" id="more">
        {ko ? '그 외 프로젝트' : 'More projects'}
      </h3>
      {other.map((project) => (
        <a className="row" key={project.id} href={'#project/' + project.id}>
          <strong>{project.title}</strong>
          <span>{project.description[locale]}</span>
          <Icon name="right" />
        </a>
      ))}
    </section>
  )
}

function Profile() {
  return (
    <>
      <section className="experience" id="experience" aria-labelledby="career-title">
        <h2 id="career-title">{ko ? '경력 및 학력' : 'Experience and education'}</h2>
        {background.map((item) => (
          <details key={item.name.en}>
            <summary className="row">
              <strong>{item.name[locale]}</strong>
              <span>{item.role[locale]}</span>
              <span className="date">{item.period}</span>
              <span className="plus" aria-hidden="true" />
            </summary>
            <div className="extras">
              {item.details.map((line) => (
                <p key={line.en}>{line[locale]}</p>
              ))}
            </div>
          </details>
        ))}
      </section>
      <section id="activities" aria-labelledby="activities-title">
        <h2 id="activities-title">{ko ? '대학 프로젝트 및 활동' : 'Campus projects and community'}</h2>
        <a href="#campus" className="campus-link">
          <div>
            <h3>{ko ? 'GDGoC 고려대학교' : 'GDGoC Korea University'}</h3>
            <p>
              {ko
                ? 'NE:XT Rendi (금상) · 호랑이사진관 · GDG KU Website · 클라우드 및 AI 세미나'
                : 'NE:XT Rendi (Gold) · Tiger Photo Studio · GDG KU Website · Cloud and AI seminars'}
            </p>
          </div>
          <span>
            {ko ? '한 페이지로 보기' : 'View all'} <Icon name="right" />
          </span>
        </a>
      </section>
    </>
  )
}

function Campus() {
  return (
    <article className="reading campus">
      <a href="#activities" className="back">
        <Icon name="left" />
        {ko ? '포트폴리오' : 'Portfolio'}
      </a>
      <p className="eyebrow">GDGoC Korea University</p>
      <h1>{ko ? '대학 프로젝트 및 활동' : 'Campus projects and community'}</h1>
      <p className="scope">
        {ko
          ? 'Backend & AI 코어 멤버 · 운영진　/　2022년 하반기 – 2025.08'
          : 'Backend & AI core member and organizer　/　H2 2022 – Aug 2025'}
      </p>
      {campus.map((item) => (
        <section className="campus-item" key={item.id} id={item.id}>
          <a
            href={base + 'projects/' + item.material}
            {...newTab}
            aria-label={
              item.name[locale] + (ko ? ' 원본 자료 열기, 새 탭' : ' original, opens in new tab')
            }
          >
            <img
              src={base + 'projects/' + item.material}
              alt=""
              width="200"
              height="120"
              loading="lazy"
            />
          </a>
          <div>
            <h2>
              {item.name[locale]}
              {item.award && <span>{item.award[locale]}</span>}
            </h2>
            <p className="meta">
              {item.role[locale]}
              {item.period && ' · ' + item.period}
            </p>
            <p>{item.text[locale]}</p>
            <div className="resources">
              <a href={base + 'projects/' + item.material} {...newTab}>
                {ko ? '원본 자료' : 'Source material'} <Icon name="external" />
              </a>
              {item.architecture && (
                <a href={base + 'projects/' + item.architecture} {...newTab}>
                  {ko ? '아키텍처' : 'Architecture'} <Icon name="external" />
                </a>
              )}
            </div>
          </div>
        </section>
      ))}
    </article>
  )
}

function About() {
  return (
    <article className="reading about">
      <a href="#top" className="back">
        <Icon name="left" />
        {ko ? '포트폴리오' : 'Portfolio'}
      </a>
      <p className="eyebrow">{ko ? '자기소개서' : 'About me'}</p>
      <div className="about-heading">
        <div>
          <h1>{name}</h1>
          <p className="scope">AI / Backend Engineer</p>
        </div>
        <a
          href={base + 'downloads/introduction.pdf'}
          download="이정재_자기소개서.pdf"
          aria-label={ko ? '자기소개서 PDF 다운로드' : 'Download personal statement in Korean'}
        >
          <Icon name="download" />
          {ko ? '자기소개서 PDF' : 'Statement PDF (KO)'}
        </a>
      </div>
      <p className="lead">{introduction.lead[locale]}</p>
      <p className="about-profile">{introduction.profile[locale]}</p>
      {introduction.sections.map((part) => (
        <section key={part.title.en}>
          <h2>{part.title[locale]}</h2>
          <p>{part.body[locale]}</p>
          <div className="resources">
            <a href={'#project/' + part.project}>
              {projects.find((project) => project.id === part.project)?.title}
              {ko ? ' 상세 보기' : ' case study'} <Icon name="right" />
            </a>
          </div>
        </section>
      ))}
      <Downloads />
    </article>
  )
}

// Each page has its own fragment so deep links also work on GitHub Pages.
function App() {
  const [hash, setHash] = useState(location.hash)
  const id = hash.startsWith('#project/') ? hash.slice(9) : ''
  const project = projects.find((item) => item.id === id)
  const activity = campus.find((item) => item.id === id)
  const isCampus = hash === '#campus' || !!activity
  const isAbout = hash === '#about'
  const detail =
    project?.title ||
    (isCampus ? (ko ? '대학 활동' : 'Campus') : isAbout ? (ko ? '자기소개서' : 'About') : '')
  const langHref = (ko ? base + 'en/' : base) + hash

  useLayoutEffect(() => {
    const update = () => setHash(location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  useLayoutEffect(() => {
    document.title = [detail, name, 'AI / Backend Engineer'].filter(Boolean).join(' · ')
    const previous = history.state?.portfolioReturn
    if (!detail && previous) {
      const link = Array.from(document.links).find((a) => a.hash === previous.hash)
      link?.focus({ preventScroll: true })
      window.scrollTo(0, previous.scrollY)
      history.replaceState(null, '')
      return
    }
    const target = activity?.id || (detail ? 'top' : hash.slice(1))
    if (detail) document.querySelector('main')?.focus({ preventScroll: true })
    if (target) document.getElementById(target)?.scrollIntoView()
    if (!detail && target && target !== 'top') {
      document
        .getElementById(target)
        ?.querySelector<HTMLElement>('a,summary')
        ?.focus({ preventScroll: true })
    }
  }, [activity, detail, hash])

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          document.querySelector('main')?.focus()
        }}
      >
        {ko ? '본문으로 이동' : 'Skip to content'}
      </a>
      <header id="top">
        <div className="wrap navbar">
          <a className="brand" href="#top" aria-label={ko ? '이정재 홈' : 'Jungjae Lee home'}>
            Jungjae Lee
          </a>
          <nav aria-label={ko ? '주요 메뉴' : 'Main navigation'}>
            <a href="#about" {...(isAbout ? { 'aria-current': 'page' as const } : newTab)}>
              {ko ? '자기소개서' : 'About'} <Icon name="external" />
            </a>
            {sectionLinks.map(([anchor, title, short]) => (
              <a href={'#' + anchor} key={anchor} aria-label={title}>
                {short ? (
                  <>
                    <span className="nav-long">{title}</span>
                    <span className="nav-short">{short}</span>
                  </>
                ) : (
                  title
                )}
              </a>
            ))}
            <a className="lang" href={langHref} lang={ko ? 'en' : 'ko'} hrefLang={ko ? 'en' : 'ko'}>
              <Icon name="globe" />
              {ko ? 'EN' : 'KO'}
            </a>
          </nav>
        </div>
      </header>
      <main
        id="main"
        className="wrap"
        tabIndex={-1}
        onClick={(event) => {
          if (detail || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
          const link = (event.target as Element).closest('a')
          if (link?.hash) {
            history.replaceState({ portfolioReturn: { hash: link.hash, scrollY: window.scrollY } }, '')
          }
        }}
      >
        {project ? (
          <ProjectCaseStudy project={project} locale={locale} />
        ) : isCampus ? (
          <Campus />
        ) : isAbout ? (
          <About />
        ) : (
          <>
            <Hero />
            <Work />
            <Profile />
          </>
        )}
      </main>
      <footer className="wrap">
        <a href={'mailto:' + email}>
          <Icon name="mail" />
          {email}
        </a>
        <a
          href="#top"
          onClick={(event) => {
            if (detail) {
              event.preventDefault()
              document.getElementById('top')?.scrollIntoView()
              document.querySelector<HTMLElement>('.brand')?.focus({ preventScroll: true })
            }
          }}
        >
          {ko ? '맨 위로' : 'Back to top'} <Icon name="up" />
        </a>
      </footer>
    </>
  )
}
export default App
