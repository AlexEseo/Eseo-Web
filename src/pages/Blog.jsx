// Blog: the blog page (/insights). Figma "Blog · index · v2" (desktop, first load and all loaded) and the mobile frame.
// One list of posts for the whole site: site.json → insights.posts (newest first). The homepage slider shows
// the first few of the same list (insights.sliderCount), so a new post is added in one place only.
// Order (Figma): label, title, subtitle; the newest post big on the left and the next two on the right;
// "More articles" — the rest as rows; "Load more" with "Showing 9 of 20 articles".
// "Load more" shows the next posts (blog.step) and disappears when every post is on screen.
// Phone: the three top posts one under another, then the rows. Tablet (not drawn in Figma): the big post
// full width, the next two side by side, rows as on desktop.
// No closing block before the footer, as in Figma. Texts: site.json → blog.
import { useEffect, useState } from 'react'
import site from '@/content/site.json'
import { PageShell } from '@/components/layout/page-shell'
import { Reveal } from '@/components/motion/reveal'
import { BlogCard } from '@/components/ui/blog-card'
import { Button } from '@/components/ui/button'
import { PostRow } from '@/components/ui/post-row'
import { SectionLabel } from '@/components/ui/section-label'
import { pageHref } from '@/lib/page-links'

export default function Blog() {
  const text = site.blog
  const posts = site.insights.posts
  const [shown, setShown] = useState(Math.min(text.firstCount, posts.length))
  const [first, ...rest] = posts.slice(0, shown)
  const side = rest.slice(0, 2)
  const rows = rest.slice(2)
  const href = (post) => pageHref('/insights', post.slug)

  useEffect(() => {
    document.title = text.metaTitle
  }, [text.metaTitle])

  return (
    <PageShell>
      {() => (
        <>
          <section className="px-5 pt-10 pb-8 md:px-10 md:pt-24 md:pb-12 lg:px-20">
            <Reveal className="mx-auto flex max-w-(--container-page) flex-col gap-4">
              <SectionLabel>{text.label}</SectionLabel>
              <div className="flex flex-col gap-5">
                <h1 className="max-w-(--container-heading) text-display-40-fixed font-semibold text-gray-900 md:text-display-48-page md:whitespace-pre-line">
                  {text.title}
                </h1>
                <p className="max-w-(--container-hero-sub) text-body-16 text-gray-600">{text.description}</p>
              </div>
            </Reveal>
          </section>

          <section className="px-5 pb-16 md:px-10 md:pb-24 lg:px-20">
            <div className="mx-auto flex max-w-(--container-page) flex-col gap-12 md:gap-16">
              <Reveal className="flex flex-col gap-8 md:gap-10 lg:flex-row lg:gap-5">
                <BlogCard post={first} featured href={href(first)} className="lg:flex-1" />
                <div className="flex flex-col gap-8 md:flex-row md:gap-5 lg:w-slide-third lg:shrink-0 lg:flex-col lg:gap-8">
                  {side.map((post) => (
                    <BlogCard key={post.slug} post={post} href={href(post)} className="md:flex-1 lg:flex-none" />
                  ))}
                </div>
              </Reveal>

              {rows.length > 0 && (
                <div className="flex flex-col gap-4 md:gap-6">
                  <h2 className="text-header-24 font-semibold text-gray-900">{text.moreTitle}</h2>
                  <ul className="border-t border-gray-200">
                    {rows.map((post) => (
                      <PostRow key={post.slug} post={post} href={href(post)} />
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-col items-center gap-3">
                {shown < posts.length && (
                  <Button variant="secondary" size="m" onClick={() => setShown((n) => Math.min(n + text.step, posts.length))}>
                    {text.loadMore}
                  </Button>
                )}
                <p className="text-body-12 text-gray-500" aria-live="polite">
                  {text.showing.replace('{shown}', shown).replace('{total}', posts.length)}
                </p>
              </div>
            </div>
          </section>
        </>
      )}
    </PageShell>
  )
}
