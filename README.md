# Neel Shah — Developer Portfolio

A premium, animated, data-driven developer portfolio built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm run start
```

This project is ready to deploy on [Vercel](https://vercel.com) with zero configuration — just import the repo.

## Editing your content

**You never need to touch component code to update your portfolio.** Every section reads from a plain-data file in `/data`. Open the relevant file, edit the values, save — the whole site updates.

| File | Controls |
|---|---|
| `data/profile.ts` | Name, title, tagline, bio paragraphs, hero roles, contact info, resume link |
| `data/social.ts` | GitHub, LinkedIn, email, phone links (footer + hero) |
| `data/codingProfiles.ts` | GitHub / LeetCode / CodeChef / GFG stats cards |
| `data/skills.ts` | Skill categories and proficiency levels |
| `data/projects.ts` | Project cards, categories, tags, links, featured project |
| `data/experience.ts` | Work / teaching / internship timeline |
| `data/education.ts` | Education timeline |
| `data/achievements.ts` | Journey / milestones timeline |
| `data/certificates.ts` | Certificate cards |
| `data/services.ts` | "How I can help" cards |
| `data/testimonials.ts` | Testimonial quotes (not yet wired into a section — add one anytime) |
| `data/navigation.ts` | Navbar links and section order |

### Adding your resume

Drop your PDF resume into `/public` (e.g. `/public/resume.pdf`) and set:

```ts
resumeUrl: "/resume.pdf",
```

in `data/profile.ts`. The hero button activates automatically.

### Adding a real project image

Project cards currently render generated initials on a gradient background so the site never ships with placeholder photography. To use a real screenshot, add the file to `/public/assets/projects/` and swap the initials block in `components/sections/Projects.tsx` for an `<Image>` component pointing at `project.image`.

### Wiring the contact form to a real inbox

The contact form in `components/sections/Contact.tsx` currently simulates a submission. To send real emails, create an API route (e.g. `app/api/contact/route.ts`) using a provider like Resend, SendGrid, or EmailJS, and call it from `handleSubmit`.

## Tech stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS** with a custom design-token theme
- **Framer Motion** for scroll reveals, hover, and page-load animation
- **Lucide Icons** + **React Icons** (platform logos)
- SEO: metadata API, Open Graph, Twitter cards, JSON-LD, dynamic sitemap & robots.txt

## Project structure

```
app/            routes, layout, metadata, sitemap, robots, 404
components/
  ui/           low-level primitives (button, badge)
  sections/     one component per page section
  shared/       cross-section widgets (nav, cursor, toast, command palette...)
data/           <- edit these files to update your content
hooks/          typing effect, scroll progress, active-section tracking
lib/            className + scroll helpers
types/          shared TypeScript interfaces for every data model
```
