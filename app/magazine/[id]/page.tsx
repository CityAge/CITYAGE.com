import type { Metadata } from 'next'
import { fetchRelated, fetchStory, readMinutes, storyHref, type RelatedStory } from '@/lib/magazine'
import { SITE_URL } from '@/lib/site'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { MagazineHeader } from '@/components/magazine-header'
import { MagazineFooter } from '@/components/magazine-footer'
import { ShareRow } from '@/components/share-row'
import { StoryImage } from '@/components/story-image'

// Each story is cached after its first view and refreshed at most once a minute.
export const revalidate = 60
export function generateStaticParams() {
  return []
}

function renderMarkdown(md: string): string {
  // Process line by line for clean, reliable rendering
  const lines = md.split('\n')
  const output: string[] = []
  
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i]
    
    // Skip empty lines
    if (!line.trim()) {
      output.push('')
      continue
    }
    
    // Headings
    if (line.startsWith('### ')) {
      line = `<h3 class="font-serif font-bold text-[22px] md:text-[24px] text-[#F2EEE4] mt-12 mb-4 leading-snug">${applyInline(line.slice(4))}</h3>`
    } else if (line.startsWith('## ')) {
      line = `<h2 class="font-serif font-bold text-[26px] md:text-[30px] text-[#F2EEE4] mt-14 mb-5 leading-snug">${applyInline(line.slice(3))}</h2>`
    } else if (line.startsWith('# ')) {
      line = `<h1 class="font-serif font-black text-[30px] md:text-[36px] text-[#F2EEE4] mt-10 mb-5 leading-tight">${applyInline(line.slice(2))}</h1>`
    // Pull quote: one bold move. 24px under a heavy rule, short gold bar.
    } else if (line.startsWith('> ')) {
      line = `<figure class="my-10 pt-5 border-t-2 border-[#F2EEE4]"><p class="font-serif text-[24px] leading-[1.25] font-medium text-[#0B0B0A] m-0">${applyInline(line.slice(2))}</p><span class="block w-12 h-[2px] bg-[#C5A059] mt-5" aria-hidden="true"></span></figure>`
    // Horizontal rule
    } else if (line.trim() === '---') {
      line = '<hr class="border-[#2A2824] my-12" />'
    // Bold-only line = a question (interviews) or a subheading: 19px, weight 600
    } else if (/^\*\*[^*]+\*\*$/.test(line.trim())) {
      line = `<p class="font-serif font-semibold text-[19px] leading-[1.35] text-[#F2EEE4] mt-8 mb-2">${applyInline(line)}</p>`
    // Regular paragraph
    } else {
      line = `<p class="type-body text-[#F2EEE4] mb-6">${applyInline(line)}</p>`
    }
    
    output.push(line)
  }
  
  return output.join('\n')
}

function applyInline(text: string): string {
  return text
    // Strip bold markers from bold-only subheadings
    .replace(/^\*\*(.+?)\*\*$/, '$1')
    // Hyperlinks first (before bold/italic)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener" class="text-[#C5A059] hover:text-[#C5A059] underline underline-offset-4 decoration-black/20 hover:decoration-[#C5A059] transition-colors font-medium">$1</a>')
    // Bold
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-[#F2EEE4]">$1</strong>')
    // Italic
    .replace(/\*(.+?)\*/g, '<em class="italic text-[#F2EEE4]">$1</em>')
}

/** Each article gets its own <title> and Open Graph title/description. */
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  let article
  try {
    article = await fetchStory(id)
  } catch {
    return {}
  }
  if (!article) return {}

  const title = `${article.headline} — CityAge`
  const description = article.deck || undefined

  return {
    title,
    description,
    // One official address per story: the readable one.
    alternates: { canonical: storyHref(article) },
    openGraph: {
      title: article.headline,
      description,
      url: `${SITE_URL}${storyHref(article)}`,
      type: 'article',
      siteName: 'CityAge',
      images: article.image_url ? [{ url: article.image_url }] : undefined,
    },
  }
}

export default async function MagazineArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  // A database failure throws here and shows error.tsx ("try again"), never the 404 page.
  const article = await fetchStory(id)
  if (!article) notFound()
  // Old coded addresses forward permanently to the readable one.
  if (article.slug && id !== article.slug) permanentRedirect(storyHref(article))
  const related: RelatedStory[] = await fetchRelated(article.vertical, article.id)

  const html = renderMarkdown(article.body || '')
  // Share URLs: the public site, slug when the row has one, else the uuid path.
  const shareUrl = `${SITE_URL}${storyHref(article)}`
  const readMin = readMinutes(article.body)
  const dateLabel = article.published_at
    ? new Date(article.published_at).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : null

  // Tells Google this is a news article, with its date, writer and publisher.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.headline,
    description: article.deck || undefined,
    image: article.image_url ? [article.image_url] : undefined,
    datePublished: article.published_at || undefined,
    dateModified: article.updated_at || article.published_at || undefined,
    articleSection: article.vertical,
    author: article.author && !/cityage/i.test(article.author)
      ? { '@type': 'Person', name: article.author }
      : { '@type': 'Organization', name: 'CityAge', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'CityAge', url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo-ca-black.png` } },
    mainEntityOfPage: shareUrl,
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0A]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <MagazineHeader />

      <article className="flex-grow">

        {/* ── ARTICLE HEADER ── */}
        <div className="border-b border-[#2A2824]">
          <div className="max-w-[800px] mx-auto px-6 pt-12 pb-10 text-center">

            {/* One meta line: section | (opinion) | date | read time */}
            <div className="type-meta flex flex-wrap items-center justify-center gap-x-3 gap-y-1 mb-6">
              <span className="text-[#C5A059]">{article.vertical}</span>
              {article.sub_vertical ? (
                <>
                  <span className="text-[#8A8475]">|</span>
                  <span>{article.sub_vertical}</span>
                </>
              ) : null}
              {dateLabel && article.published_at ? (
                <>
                  <span className="text-[#8A8475]">|</span>
                  <time dateTime={article.published_at}>{dateLabel}</time>
                </>
              ) : null}
              <span className="text-[#8A8475]">|</span>
              <span>{readMin} min read</span>
            </div>

            {/* Headline */}
            <h1 className="type-lead-h tracking-normal mb-5 text-[#F2EEE4]">
              {article.headline}
            </h1>

            {/* Deck */}
            {article.deck && (
              <p
                className="type-deck text-[#B8B2A4] max-w-[640px] mx-auto mb-6 [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-1 hover:[&_a]:decoration-2"
                dangerouslySetInnerHTML={{ __html: applyInline(article.deck) }}
              />
            )}

            {/* Writer */}
            {article.author ? (
              <div className="flex items-baseline justify-center gap-2 mb-6">
                <span className="type-meta">Writer</span>
                <span className="font-serif text-[15px] text-[#F2EEE4]">{article.author}</span>
              </div>
            ) : null}

            {/* Share */}
            <div className="pt-1">
              <ShareRow url={shareUrl} title={article.headline} align="center" />
            </div>
          </div>
        </div>

        {/* ── HERO IMAGE ── */}
        {article.image_url && (
          <div className="max-w-[960px] mx-auto px-6 pt-10 pb-2">
            <div className="relative w-full aspect-[16/9] overflow-hidden">
              <StoryImage src={article.image_url} alt={article.headline} sizes="(max-width: 960px) 100vw, 960px" priority />
            </div>
            {article.image_credit && (
              <p className="font-mono text-[9px] tracking-[0.1em] text-[#8A8475] mt-2">
                {article.image_credit_url ? (
                  <a href={article.image_credit_url} target="_blank" rel="noopener" className="hover:text-[#0B0B0A] transition-colors">
                    {article.image_credit}
                  </a>
                ) : article.image_credit}
              </p>
            )}
          </div>
        )}

        {/* ── BODY + SIDEBAR ── */}
        <div className="max-w-[1100px] mx-auto px-6 md:px-10 py-10 md:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-16">

            {/* Body */}
            <div>
              <div
                className="article-body"
                dangerouslySetInnerHTML={{ __html: html }}
              />
              {/* Share, again, after the last paragraph */}
              <div className="mt-2 pt-8 border-t border-[#2A2824]">
                <ShareRow url={shareUrl} title={article.headline} />
              </div>
            </div>

            {/* Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                {related.length > 0 && (
                  <>
                    <div className="border-t-2 border-[#F2EEE4] pt-3 mb-6">
                      <span className="font-serif font-bold text-[18px] leading-none uppercase tracking-[0.02em] text-[#F2EEE4]">Recommendations</span>
                    </div>
                    <div className="space-y-8">
                      {related.map((a) => (
                        <div key={a.id}>
                          {a.image_url && (
                            <Link href={storyHref(a)} className="relative block w-full aspect-[16/10] mb-3 overflow-hidden" tabIndex={-1} aria-hidden="true">
                              <StoryImage src={a.image_url} alt="" sizes="260px" />
                            </Link>
                          )}
                          <h4 className="font-serif font-medium text-[16px] leading-snug mb-2">
                            <Link href={storyHref(a)} className="story-link">{a.headline}</Link>
                          </h4>
                          <span className="type-meta block">{readMinutes(a.body)} min read</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* Subscribe nudge */}
                <div className="mt-12 bg-black text-white p-6">
                  <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#C5A059] block mb-3">
                    The Urban Planet
                  </span>
                  <p className="font-serif text-white/60 text-[13px] leading-relaxed mb-5">
                    CityAge’s Sunday letter. A five-minute read.
                  </p>
                  <a href="/subscribe" className="block w-full bg-[#C5A059] text-[#0B0B0A] font-mono text-[9px] font-black tracking-[0.2em] uppercase py-2.5 text-center hover:bg-[#F2EEE4] transition-colors">
                    Subscribe
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>

      </article>

      <MagazineFooter />
    </div>
  )
}
