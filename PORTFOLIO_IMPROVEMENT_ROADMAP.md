# Portfolio Improvement Roadmap

This document is the working plan for improving the portfolio one step at a time.

## Main Goals

The portfolio should quickly answer three questions:

1. What do you build?
2. How well do you build it?
3. Where can someone verify your work?

Priorities are clarity, credibility, performance, accessibility, and visual polish.

## 1. Improve The First Screen

The hero section should communicate a specific engineering identity and provide clear next actions.

Current direction:

> Engineer building scalable backend systems, AI-powered products, contributing to open source, and occasionally shipping indie projects.

Possible improved direction:

> Software Engineer building reliable Java and Spring Boot systems, AI products, and developer tools.

Add clear actions near the introduction:

- View projects
- Read engineering notes
- Download resume

Show strong proof early:

- Current role
- Core technologies
- One or two notable projects
- A link to the resume or GitHub

## 2. Make Projects More Meaningful

Project cards currently emphasize technologies and descriptions. Improve them by showing outcomes and personal contribution.

For each important project, add:

- The problem it solves
- Your specific contribution
- One measurable result
- GitHub link
- Live demo link
- Architecture diagram when technically useful

Prefer specific evidence:

> Reduced API response time by 38% by adding Redis caching and query optimization.

This is stronger than only listing:

> Built with Spring Boot and MySQL.

### Project Video Performance

The project cards currently autoplay videos. Multiple autoplaying videos can consume mobile CPU, GPU, battery, and bandwidth.

Use metadata preload and a poster image:

```tsx
<video
  src={video}
  muted
  playsInline
  preload="metadata"
  poster={image}
  className="..."
/>
```

Possible later improvements:

- Enable autoplay only on desktop.
- Start playback when a card enters the viewport.
- Use a still image on mobile.
- Keep video files compressed and short.
- Fix all public video paths so they begin with `/`.

## 3. Improve Blog Navigation

The blog list is currently a plain list of links. Make it easier to scan and discover content.

Potential features:

- Search
- Topic or category filters
- Reading time
- Short summaries
- Featured article
- Previous and next article navigation
- Related posts
- Table of contents for long posts

Example blog item:

```text
CAP Theorem Isn't What Most Engineers Think
Distributed Systems | 8 min read
The real tradeoff appears when a network partition prevents communication.
```

The blog can become the strongest differentiator of the portfolio if it feels like a focused engineering publication.

## 4. Improve Blog Rendering

Keep MDX for now. MDX is not inherently the cause of the navigation delay.

The current rendering pipeline uses Markdown parsing and `rehype-pretty-code`. Syntax highlighting, especially Shiki, is the likely expensive operation.

Optimization options:

- Pre-render blog HTML at build time.
- Cache parsed content.
- Reuse the configured Markdown processor.
- Avoid rebuilding syntax highlighting for every request.
- Consider removing `rehype-pretty-code` if highlighting is not essential.
- Consider a lighter highlighter such as `rehype-highlight`.
- Avoid polling comments every 10 seconds unless live updates are required.

MDX is useful when posts need custom React components:

```mdx
<ArchitectureDiagram />
<Callout type="warning" />
<CodeTabs />
```

If posts only need headings, code, lists, links, and images, regular Markdown would be simpler, but replacing MDX is not required for performance.

## 5. Add Proper Blog Images

Store images in the public directory:

```text
public/blog/redis-caching.png
```

Use front matter:

```md
---
title: "How Redis Caching Works"
publishedAt: "2026-08-29"
summary: "A practical explanation of caching patterns."
image: "/blog/redis-caching.png"
---
```

Display the image near the article header with Next Image:

```tsx
<Image
  src={post.metadata.image}
  alt={post.metadata.title}
  width={1200}
  height={630}
  priority
/>
```

Inline Markdown images should also use root-relative paths:

```md
![Architecture diagram](/blog/redis-architecture.png)
```

The `image` front matter field is useful for article headers and social metadata. It does not automatically display the image in the article unless the page renders it.

## 6. Reduce Expensive Visual Effects

The liquid glass uses:

- `backdrop-filter`
- SVG turbulence
- SVG displacement
- Framer Motion mouse tracking
- Animated icon resizing

These effects can be expensive on mobile devices.

Support users who prefer less motion:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

Use a simpler mobile glass fallback when necessary:

```css
@media (max-width: 768px) {
  .liquid-glass-effect {
    filter: none;
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
  }
}
```

A smooth interface is more valuable than a stronger effect that causes scrolling or interaction lag.

## 7. Improve Accessibility

Add and verify:

- Visible focus states
- Descriptive `alt` text
- Keyboard-accessible navigation
- `aria-label` values for icon-only controls
- Correct heading hierarchy
- Sufficient color contrast
- Reduced-motion support
- Keyboard access to tooltips and controls

Icon links should have accessible labels even when a tooltip is unavailable to a screen reader.

## 8. Fix Content Accuracy

Review all personal and professional details in `src/data/resume.tsx`.

Verify:

- Location
- Current job title
- Employment dates
- Education dates
- Project status
- Contact details
- Resume link
- Social profile links

Avoid stale hardcoded text such as:

```text
34+ Articles
```

Either keep it updated or calculate it from the actual content files.

## 9. Add Technical Credibility

Useful additions for a backend-focused engineer:

- GitHub contribution activity
- Open-source projects
- System design case studies
- Architecture diagrams
- API documentation samples
- Production lessons
- Performance benchmarks
- Testing examples
- CI/CD examples
- Technology tradeoff explanations

A strong technical case study is usually more valuable than another decorative animation.

## 10. Measure Performance

Use these tools:

- Lighthouse
- Chrome DevTools Performance panel
- PageSpeed Insights
- WebPageTest
- BrowserStack for iOS testing
- Playwright WebKit for a local Safari approximation

Monitor:

- Largest Contentful Paint
- Total Blocking Time
- Cumulative Layout Shift
- JavaScript bundle size
- Video network usage
- Backdrop-filter GPU cost
- Time required to open a blog post

Always compare development and production behavior. Test the production build with:

```powershell
pnpm build
pnpm start
```

Development mode can compile routes on demand and appear much slower than production.

## Recommended Implementation Order

1. Fix video paths and prevent unnecessary video autoplay.
2. Improve the hero with specific positioning and clear actions.
3. Add summaries, categories, and reading time to the blog.
4. Render blog content at build time and reduce syntax-highlighting overhead.
5. Add optimized article images.
6. Reduce liquid-glass work on mobile.
7. Add project metrics and architecture case studies.
8. Improve accessibility and metadata.
9. Measure the production site with Lighthouse and BrowserStack.

## Working Rule

Implement one focused improvement at a time. After each change:

1. Run the narrowest relevant test or typecheck.
2. Test desktop and mobile layouts.
3. Check the production build when the change affects routing or rendering.
4. Review the Git diff before committing.
5. Keep unrelated changes out of the commit.
