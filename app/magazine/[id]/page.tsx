import { presentArticle, presentListing } from '@/lib/story-presentation'
import { nieldPath, canadaPath } from '@/lib/editorial-search'
import type { Metadata } from 'next'
import { fetchRelated, fetchStory, readMinutes, storyHref, type RelatedStory } from '@/lib/magazine'
import { SITE_URL } from '@/lib/site'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { Reader } from '@/components/retrofuture/reader'
import { Byline } from '@/components/retrofuture/byline'
import styles from '@/components/retrofuture/reader.module.css'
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
      line = `<h3 class="font-serif font-bold text-[22px] md:text-[24px] text-black mt-12 mb-4 leading-snug">${applyInline(line.slice(4))}</h3>`
    } else if (line.startsWith('## ')) {
      line = `<h2 class="font-serif font-bold text-[26px] md:text-[30px] text-black mt-14 mb-5 leading-snug">${applyInline(line.slice(3))}</h2>`
    } else if (line.startsWith('# ')) {
      line = `<h1 class="font-serif font-black text-[30px] md:text-[36px] text-black mt-10 mb-5 leading-tight">${applyInline(line.slice(2))}</h1>`
    // Pull quote: one bold move. 24px under a heavy rule, short gold bar.
    } else if (line.startsWith('> ')) {
      line = `<figure class="my-10 pt-5 border-t-2 border-black"><p class="font-serif text-[24px] leading-[1.25] font-medium text-black m-0">${applyInline(line.slice(2))}</p><span class="block w-12 h-[2px] bg-[#C5A059] mt-5" aria-hidden="true"></span></figure>`
    // Horizontal rule
    } else if (line.trim() === '---') {
      line = '<hr class="border-black/10 my-12" />'
    // Bold-only line = a question (interviews) or a subheading: 19px, weight 600
    } else if (/^\*\*[^*]+\*\*$/.test(line.trim())) {
      line = `<p class="font-serif font-semibold text-[19px] leading-[1.35] text-black mt-8 mb-2">${applyInline(line)}</p>`
    // Regular paragraph
    } else {
      line = `<p class="type-body text-black/85 mb-6">${applyInline(line)}</p>`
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
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener" class="text-[#1A365D] hover:text-[#C5A059] underline underline-offset-4 decoration-black/20 hover:decoration-[#C5A059] transition-colors font-medium">$1</a>')
    // Bold
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-black">$1</strong>')
    // Italic
    .replace(/\*(.+?)\*/g, '<em class="italic text-black/70">$1</em>')
}

/** Each article gets its own <title> and Open Graph title/description. */
function shareImage(article: { id: string; slug: string | null; image_url: string | null }) {
  if (article.image_url) return new URL(article.image_url, SITE_URL).href
  const path = storyHref(article)
  if (path === nieldPath) return SITE_URL + '/retrofuture/lift-off.jpg'
  if (path === canadaPath) return SITE_URL + '/retrofuture/canada-globe.png'
  return SITE_URL + '/earth-lights.jpg'
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  let record
  try {
    record = await fetchStory(id)
  } catch {
    return {}
  }
  if (!record) return {}
  const article = presentArticle(record)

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
      images: [{ url: shareImage(article) }],
    },
  }
}

export default async function MagazineArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  // A database failure throws here and shows error.tsx ("try again"), never the 404 page.
  const record = await fetchStory(id)
  if (!record) notFound()
  const article = presentArticle(record)
  // Old coded addresses forward permanently to the readable one.
  if (article.slug && id !== article.slug) permanentRedirect(storyHref(article))
  const related: RelatedStory[] = (await fetchRelated(article.vertical, article.id)).map(presentListing)

  // The Nield deck identifies the interviewer. Other stories retain their supplied author.
  const nield = article.slug === 'get-ready-for-trips-between-spaceports-and-rocket-ships-to-tokyo'
    && /Miro Cernetig interviewed George Nield/i.test(article.deck ?? '')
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
    image: [shareImage(article)],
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
    <Reader>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      <article className="flex-grow">

        <header className={styles.opening}>
          <h1 className={article.headline.length < 28 ? styles.short : styles.storyTitle}>{article.headline}</h1>
          {article.deck && (
            <p className={styles.deck} dangerouslySetInnerHTML={{ __html: applyInline(article.deck) }} />
          )}
          <Byline author={nield ? 'Miro Cernetig' : article.author} interview={nield}>
            {article.vertical !== article.sub_vertical && /opinion|sponsor|partner|advertorial|paid content/i.test(article.vertical) && (
              <strong>{article.vertical}</strong>
            )}
            {article.sub_vertical && <strong>{article.sub_vertical}</strong>}
            <span>{readMin} min read</span>
            {dateLabel && article.published_at && <time dateTime={article.published_at}>{dateLabel}</time>}
          </Byline>
        </header>

        {/* ── HERO IMAGE ── */}
        {article.image_url && (
          <div className={styles.opening}>
            <div className={article.illustration ? "relative w-full aspect-[3/2] overflow-hidden" : "relative w-full aspect-[16/9] overflow-hidden"}>
              <StoryImage src={article.image_url} alt={article.illustration?.alt ?? article.headline} sizes="(max-width: 960px) 100vw, 960px" priority />
            </div>
            {article.image_credit && (
              <p className={styles.source}>
                {article.image_credit_url ? (
                  <a href={article.image_credit_url} target="_blank" rel="noopener" className="hover:text-black transition-colors">
                    {article.image_credit}
                  </a>
                ) : article.image_credit}
              </p>
            )}
          </div>
        )}

        {/* ── BODY + SIDEBAR ── */}
        <div className={styles.reading}>
          <div className={styles.columns}>

            {/* Body */}
            <div>
              <div
                className={styles.storyBody + ' article-body'}
                dangerouslySetInnerHTML={{ __html: html }}
              />
              {/* Share, again, after the last paragraph */}
              <div className={styles.share}>
                <ShareRow url={shareUrl} title={article.headline} />
              </div>
            </div>

            {/* Sidebar */}
            <aside className={styles.extras}>
              <div className="sticky top-28">
                {related.length > 0 && (
                  <>
                    <div className="border-t-2 border-current pt-3 mb-6">
                      <span className="font-serif font-bold text-[18px] leading-none uppercase tracking-[0.02em]">Recommendations</span>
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
                  <a href="/subscribe" className="block w-full bg-[#C5A059] text-black font-mono text-[9px] font-black tracking-[0.2em] uppercase py-2.5 text-center hover:bg-white transition-colors">
                    Subscribe
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>

      </article>

      <MagazineFooter />
    </Reader>
  )
}
