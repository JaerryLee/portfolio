import { Icon } from './Icons'
import { blogPostUrl } from './links'
import { featured, type Locale, type Project } from './projects'

export default function ProjectCaseStudy({ project, locale }: { project: Project; locale: Locale }) {
  const ko = locale === 'ko'
  const next = featured.find((item) => item.id !== project.id)!
  return (
    <article className="reading case">
      <a href="#projects" className="back">
        <Icon name="left" />
        {ko ? '프로젝트 목록' : 'Projects'}
      </a>
      <header>
        <p className="eyebrow">NC AI&ensp; / &ensp;{project.period}</p>
        <h1>{project.title}</h1>
        <p className="scope">{project.role[locale]}</p>
        <p className="lead">{project.description[locale]}</p>
      </header>
      <section>
        <h2>{ko ? '해결할 문제' : 'The challenge'}</h2>
        <p>{project.problem[locale]}</p>
        <figure>
          <ol className="flow">
            {project.steps.map((step, i) => (
              <li key={step.en}>
                {step[locale]}
                {i < project.steps.length - 1 && <Icon name="right" />}
              </li>
            ))}
          </ol>
          <figcaption>{ko ? '핵심 처리 과정을 요약한 개념도' : 'Simplified processing flow'}</figcaption>
        </figure>
      </section>
      <section>
        <h2>{ko ? '내가 구현한 기능과 설계 판단' : 'What I built and why'}</h2>
        {project.decisions.map((decision, i) => (
          <div key={decision.title.en} className="decision">
            <h3>
              <span aria-hidden="true">0{i + 1}</span>
              {decision.title[locale]}
            </h3>
            <p>{decision.text[locale]}</p>
          </div>
        ))}
      </section>
      <section>
        <h2>{ko ? '결과' : 'Outcome'}</h2>
        <p>{project.result[locale]}</p>
        <p className="tech">{project.tech.join(' · ')}</p>
        <div className="resources">
          {project.blogPost && (
            <a href={blogPostUrl(project.blogPost)} target="_blank" rel="noopener noreferrer">
              {ko ? '설계 기록 읽기' : 'Engineering notes (KO)'} <Icon name="external" />
            </a>
          )}
          {project.service && (
            <a href={project.service} target="_blank" rel="noopener noreferrer">
              {ko ? '서비스 방문' : 'Visit service'} <Icon name="external" />
            </a>
          )}
        </div>
      </section>
      <div className="next">
        <a href="#projects" className="back">
          <Icon name="left" />
          {ko ? '프로젝트 목록' : 'Projects'}
        </a>
        <a href={'#project/' + next.id}>
          {next.title} <Icon name="right" />
        </a>
      </div>
    </article>
  )
}
