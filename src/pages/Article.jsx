// Article: one blog article (/insights/<slug>). Figma page "Blog · article" (20 frames, desktop only).
// One template for every article: only the text and the photo differ. The article's own file
// src/content/articles/<slug>.json (passed in as "data") holds the summary, read time, photo, key takeaways,
// sections and sources. Title and date come from the blog list (site.json → insights.posts), so they are written once.
// Shared labels: site.json → article.
// To add an article: add it to insights.posts and add its file to src/content/articles — the page appears by itself.
// Order (Figma): "All articles", date · read time, title, summary; cover photo; "In this article" on the left
// and the text on the right (key takeaways, sections, sources); the email signup; "Keep reading." with three posts.
// A section is a list of blocks: "p" (paragraph), "ul" / "ol" (lists), "formula", "table", "quote".
// Phone and tablet (not drawn in Figma): one column, no "In this article" list.
import { useEffect } from 'react'
import site from '@/content/site.json'
import { PageShell } from '@/components/layout/page-shell'
import { Reveal } from '@/components/motion/reveal'
import { Newsletter } from '@/components/sections/Newsletter'
import { ArticleFormula } from '@/components/ui/article-formula'
import { ArticleQuote } from '@/components/ui/article-quote'
import { ArticleSources } from '@/components/ui/article-sources'
import { ArticleTable } from '@/components/ui/article-table'
import { ArticleTakeaways } from '@/components/ui/article-takeaways'
import { ArticleToc } from '@/components/ui/article-toc'
import { Link } from '@/components/ui/link'
import { PostCard } from '@/components/ui/post-card'
import { SectionHeading } from '@/components/ui/section-heading'
import { currentPath } from '@/lib/pages'
import { pageHref } from '@/lib/page-links'

// "What a good MER looks like" → "what-a-good-mer-looks-like": the address of a section (#...).
const sectionId = (title) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const listClass = 'flex flex-col gap-2 pl-6 text-article-18 text-gray-600 marker:text-gray-600'

// One block of a section. Boxes (formula, table, quote) get a little more air above and below, as in Figma.
function Block({ block }) {
  switch (block.type) {
    case 'ul':
      return (
        <ul className={`${listClass} list-disc`}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    case 'ol':
      return (
        <ol className={`${listClass} list-decimal`}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      )
    case 'formula':
      return <ArticleFormula text={block.text} note={block.note} className="my-3" />
    case 'table':
      return <ArticleTable head={block.head} rows={block.rows} className="my-3" />
    case 'quote':
      return <ArticleQuote text={block.text} className="my-3" />
    default:
      return <p className="text-article-18 text-gray-600">{block.text}</p>
  }
}

export default function Article({ data }) {
  const text = site.article
  const posts = site.insights.posts
  const slug = currentPath().split('/').pop()
  const post = posts.find((p) => p.slug === slug)
  const sections = data.sections.map((s) => ({ ...s, id: sectionId(s.title) }))
  const more = posts.filter((p) => p.slug !== slug).slice(0, text.keepCount)

  useEffect(() => {
    document.title = `${post.title} — ESEO Marketing`
  }, [post.title])

  return (
    <PageShell>
      {() => (
        <>
          <section className="px-5 pt-10 pb-8 md:px-10 md:pt-16 md:pb-12 lg:px-20">
            <div className="mx-auto flex max-w-(--container-page) flex-col gap-8">
              <Link href={text.backHref} className="self-start">
                {text.back}
              </Link>
              <div className="flex max-w-(--container-case-intro) flex-col gap-4">
                <p className="text-body-12 text-gray-500">
                  {post.date} · {data.readTime}
                </p>
                <h1 className="text-display-48-page font-semibold text-gray-900">{post.title}</h1>
                <p className="text-article-20 text-gray-600">{data.lede}</p>
              </div>
            </div>
          </section>

          <div className="px-5 pb-10 md:px-10 md:pb-16 lg:px-20">
            <img
              src={data.cover}
              alt={data.coverAlt}
              fetchPriority="high"
              decoding="async"
              className="mx-auto aspect-case-cover-sm w-full max-w-(--container-page) rounded-24 bg-gray-100 object-cover md:aspect-case-cover"
            />
          </div>

          <div className="px-5 pb-16 md:px-10 md:pb-24 lg:px-20">
            <div className="mx-auto flex max-w-(--container-page) gap-16">
              <ArticleToc
                label={text.toc}
                items={sections}
                className="sticky top-toc hidden w-(--container-toc) shrink-0 self-start lg:flex"
              />
              <article className="flex min-w-0 max-w-(--container-article) flex-1 flex-col gap-12 md:gap-16">
                <ArticleTakeaways label={text.takeaways} items={data.takeaways} />
                {sections.map((section) => (
                  <section key={section.id} id={section.id} className="flex scroll-mt-header flex-col gap-4">
                    <h2 className="text-header-28 font-semibold text-gray-900">{section.title}</h2>
                    <div className="flex flex-col gap-5">
                      {section.blocks.map((block, i) => (
                        <Block key={i} block={block} />
                      ))}
                    </div>
                  </section>
                ))}
                <ArticleSources title={text.sources} items={data.sources} />
              </article>
            </div>
          </div>

          <div className="px-5 pb-16 md:px-10 md:pb-24 lg:px-20">
            <Reveal className="mx-auto max-w-(--container-page)">
              <Newsletter text={text.newsletter} form={site.form} />
            </Reveal>
          </div>

          <section className="px-5 pb-16 md:px-10 md:pb-24 lg:px-20">
            <div className="mx-auto flex max-w-(--container-page) flex-col gap-8 md:gap-12">
              <Reveal>
                <SectionHeading align="left" title={text.keepReading} />
              </Reveal>
              <Reveal className="grid gap-10 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
                {more.map((p, i) => (
                  <PostCard
                    key={p.slug}
                    cover={p.cover}
                    coverAlt={p.coverAlt}
                    title={p.title}
                    excerpt={p.excerpt}
                    meta={p.author ? `${p.date} · ${p.author}` : p.date}
                    href={pageHref('/insights', p.slug)}
                    // tablet shows two cards side by side; the third would sit alone on a row
                    className={i === 2 ? 'md:max-lg:hidden' : undefined}
                  />
                ))}
              </Reveal>
            </div>
          </section>
        </>
      )}
    </PageShell>
  )
}
