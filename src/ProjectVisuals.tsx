import { useState } from 'react'
import { Icon } from './Icons'
import type { Locale } from './projects'
import product from './art/vaetki-product.webp'
import banner from './art/vaetki-banner.webp'
import editor from './art/vaetki-editor.webp'
import './ProjectVisuals.css'

type Props = { locale: Locale }

// This illustration uses fictional text, never an internal document or a live model response.
export function CitationExample({ locale, changed = false }: Props & { changed?: boolean }) {
  const ko = locale === 'ko'
  const day = changed ? 13 : 12
  return (
    <div className="citation">
      <div className="query">
        <Icon name="search" />
        {ko ? '워크숍 신청은 언제까지인가요?' : 'When does registration close?'}
      </div>
      <div className="answer">
        {ko ? '6월 12일 오후 6시까지입니다.' : 'June 12 at 6 PM.'}
        {!changed && <sup>[1]</sup>}
      </div>
      <div className="evidence">
        <span>
          {!changed && '[1]  '}
          {ko ? '워크숍 안내.md' : 'Workshop.md'}
        </span>
        {changed ? (
          <span className="mismatch">{ko ? '인용 링크 제외' : 'Citation removed'}</span>
        ) : (
          <span className="match">
            <Icon name="verified" />
            {ko ? '인용 일치' : 'Quote matched'}
          </span>
        )}
      </div>
      <div className="quote">
        {ko ? (
          <>
            “참가 신청은 <mark>6월 {day}일 오후 6시</mark>에 마감합니다.”
          </>
        ) : (
          <>
            “Sign up by <mark>June {day} at 6 PM</mark>.”
          </>
        )}
      </div>
    </div>
  )
}

export function BannerComparison({ locale }: Props) {
  const ko = locale === 'ko'
  return (
    <div className="comparison">
      <div>
        {ko ? '상품 원본' : 'Product photo'}
        <div className="product-frame">
          <img
            src={product}
            width={860}
            height={580}
            alt={ko ? '흰 배경에 놓인 화장품' : 'Skincare product on white'}
          />
        </div>
      </div>
      <Icon name="right" />
      <div>
        {ko ? '생성된 배너' : 'Generated banner'}
        <div className="product-frame">
          <img
            src={banner}
            width={860}
            height={580}
            alt={
              ko
                ? '같은 상품에 이끼 배경과 홍보 문구를 적용한 배너'
                : 'The same product on moss with promotional text'
            }
          />
        </div>
      </div>
    </div>
  )
}

export function CitationDemo({ locale }: Props) {
  const ko = locale === 'ko'
  const [changed, setChanged] = useState(false)
  return (
    <figure className="citation-demo">
      <div className="demo-panel">
        <div
          className="switch"
          role="group"
          aria-label={ko ? '원문 버전 선택' : 'Choose a source version'}
        >
          <button type="button" aria-pressed={!changed} onClick={() => setChanged(false)}>
            {ko ? '검색 당시 원문' : 'Original source'}
          </button>
          <button type="button" aria-pressed={changed} onClick={() => setChanged(true)}>
            {ko ? '수정된 원문' : 'Updated source'}
          </button>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <CitationExample locale={locale} changed={changed} />
          <p>
            {changed
              ? ko
                ? '마감일이 13일로 바뀌어 기존 답변의 인용 링크를 제외합니다.'
                : 'The deadline changed to June 13, so the old citation is removed.'
              : ko
                ? '답변에 사용한 날짜와 시간이 원문과 일치해 출처를 표시합니다.'
                : 'The date and time match the source, so the citation is shown.'}
          </p>
        </div>
      </div>
      <figcaption>
        {ko
          ? '가상 문서로 재구성한 인용 검증 예시'
          : 'Illustration of citation checks using a fictional document'}
      </figcaption>
    </figure>
  )
}

export function BannerEditor({ locale }: Props) {
  const ko = locale === 'ko'
  return (
    <figure className="editor">
      <a href={editor} target="_blank" rel="noopener noreferrer">
        <img
          src={editor}
          width={1800}
          height={1023}
          loading="lazy"
          alt={
            ko
              ? 'VAETKI Commerce에서 배너 문구를 편집하고 오른쪽 패널에서 시안을 선택하는 화면'
              : 'Editing a banner headline and selecting a variation in the VAETKI Commerce editor'
          }
        />
        <span>
          {ko ? '편집 화면 크게 보기' : 'View full editor'} <Icon name="external" />
        </span>
      </a>
      <figcaption>
        {ko
          ? '출처 · NC AI, VAETKI Commerce 배너 제작 가이드'
          : 'Source · NC AI, VAETKI Commerce banner creation guide'}
      </figcaption>
    </figure>
  )
}
