import { Icon } from './Icons'
import { BannerEditor, CitationDemo } from './ProjectVisuals'
import { blogPostUrl } from './links'
import { projects, type Locale, type Project } from './projects'

export default function ProjectCaseStudy({
  project,
  locale,
}: {
  project: Project
  locale: Locale
}) {
  const ko = locale === 'ko'
  const index = projects.indexOf(project)
  const previous = projects[index - 1]
  const next = projects[index + 1]
  const listLabel = ko ? '프로젝트 목록' : 'Projects'
  return (
    <article className="reading case">
      <a href="#projects" className="back">
        <Icon name="left" />
        {listLabel}
      </a>
      <header>
        <p className="eyebrow">NC AI&ensp; / &ensp;{project.period}</p>
        <h1>{project.title}</h1>
        <p className="scope">{project.role[locale]}</p>
        <p className="lead">{project.lead[locale]}</p>
      </header>
      <section>
        <h2>{project.challenge[locale]}</h2>
        <p>{project.problem[locale]}</p>
        {project.id === 'agp-wiki' && <CitationDemo locale={locale} />}
        {project.id === 'vaetki' && <BannerEditor locale={locale} />}
        <figure aria-labelledby="flow-title">
          <h3 id="flow-title" className="architecture-title">
            {project.flowTitle[locale]}
          </h3>
          <ol className="flow">
            {project.steps.map((step, i) => (
              <li key={step.label.en}>
                <span>
                  {step.label[locale]}
                  <small>{step.tool[locale]}</small>
                </span>
                {i < project.steps.length - 1 && <Icon name="right" />}
              </li>
            ))}
          </ol>
        </figure>
        <h3 className="architecture-title">{project.focus.title[locale]}</h3>
        <dl className="case-facts">
          {project.focus.rows.map(({ title, model, text }) => (
            <div key={title.en}>
              <dt>{title[locale]}</dt>
              <dd>
                {model && <strong>{model[locale]}</strong>}
                {text[locale]}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2>{ko ? '내가 구현한 기능과 설계 판단' : 'What I built and why'}</h2>
        {project.decisions.map((decision, i) => (
          <div key={decision.title.en} className="decision">
            <h3>
              <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              {decision.title[locale]}
            </h3>
            <p>{decision.text[locale]}</p>
          </div>
        ))}
      </section>
      <section>
        <h2>{project.resultTitle[locale]}</h2>
        <p>{project.result[locale]}</p>
        {project.scopeNote && <p className="scope-note">{project.scopeNote[locale]}</p>}
        <p className="tech">{project.tech.join('\u00a0· ')}</p>
        {(project.notes || project.press) && (
          <div className="resources">
            {project.notes?.map((note) => (
              <a
                key={note.slug}
                href={blogPostUrl(note.slug)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {note.label[locale]} <Icon name="external" />
              </a>
            ))}
            {project.press && (
              <a href={project.press} target="_blank" rel="noopener noreferrer">
                {ko ? 'NC AI 공식 출시 자료' : 'NC AI launch announcement (KO)'}{' '}
                <Icon name="external" />
              </a>
            )}
          </div>
        )}
      </section>
      <div className="next" role="navigation" aria-label={ko ? '프로젝트 이동' : 'Project navigation'}>
        <a
          href={previous ? '#project/' + previous.id : '#projects'}
          rel={previous ? 'prev' : undefined}
        >
          <Icon name="left" />
          {previous?.title ?? listLabel}
        </a>
        <a href={next ? '#project/' + next.id : '#projects'} rel={next ? 'next' : undefined}>
          {next?.title ?? listLabel} <Icon name="right" />
        </a>
      </div>
    </article>
  )
}
