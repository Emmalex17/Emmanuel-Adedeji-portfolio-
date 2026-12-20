# Emmanuel Adedeji · Portfolio

Next.js (App Router) and TypeScript. Every page is generated at build time, so the site is fast, cheap to host and works without a server.

Live address: https://emmanueladedeji.com

## Run it on your computer

You need Node.js 20 or newer (check with `node -v`).

```bash
npm install        # first time only
npm run dev        # opens on http://localhost:3000, reloads as you edit
```

Other commands:

| Command             | What it does                                            |
| ------------------- | ------------------------------------------------------- |
| `npm run build`     | Builds the production site (the same thing Vercel runs) |
| `npm start`         | Serves that build on http://localhost:3000              |
| `npm run typecheck` | Checks the TypeScript without building                  |
| `npm run format`    | Tidies the code formatting                              |

## Where things are

```
app/                     One folder per page; each page.tsx is that page's content
  page.tsx               Home  (/)
  work/                  Work list and the six case studies (/work/regtech365 …)
  notes/                 Field Notes list and the four posts (/notes/…)
  about/ coaching/ contact/ cv/
  layout.tsx             Header, footer, fonts, site-wide title and preview image
  globals.css            All styles, with light and dark colours at the top
  sitemap.ts robots.ts   For search engines
components/              Shared pieces: header, cards, post lists, testimonials, diagrams…
lib/
  routes.ts              Every page's address and title. Change an address here and all links follow
  site.ts                The main address (www.emmanueladedeji.com), default description, share images
  content.ts             Cards, markets, side projects, Field Notes list, testimonials, team chart, file paths
  figures.ts             The diagrams (they return SVG)
public/                  Images, fonts, CVs, favicon, and share cards in public/og/
scripts/share-images.mjs Makes the share cards (see below)
```

## Common edits

**Change text on a page:** open that page's `page.tsx` in `app/` and edit the words between the tags.

**Work filters:** each case-study card in `CASES` (`lib/content.ts`) has an `f` field listing the filters it appears under, by skill (`Strategy`, `AI`, `Technical`, `Leadership`) and by market (`RegTech`, `Fintech`, `AgriTech`, `Gov`). The buttons themselves are in `components/FilterChips.tsx`.

**Markets and side projects:** the "Markets I've built for" strip on Home reads from `MARKETS`, and the "Beyond the case studies" cards on Work read from `EXTRAS`, both in `lib/content.ts`. Give an extra a `link` to show an "Open" button; leave it out when there is nothing public to open.

**Add a testimonial:** add an entry to `TESTIMONIALS` in `lib/content.ts`:

```ts
{
  w: "home",                       // or "coaching": the page it appears on
  h: "A short line lifted from the quote, shown large.",
  q: ["First paragraph of the quote.", "Second paragraph."],
  n: "Full name",
  r: "Role, Organisation",
  c: "How they know Emmanuel",
},
```

The section appears by itself once it has an entry; with two or more it switches to two columns. Only add quotes the person has approved for public use.

**Add a Field Notes post:**

1. Copy one of the folders in `app/notes/` (for example `empowered-product-teams`), rename it, and change the text.
2. Add its address and title to `lib/routes.ts`.
3. Add it to `POSTS` in `lib/content.ts` (newest last). `n` picks its drawing in `lib/figures.ts`; `cs` lists the case studies shown beside it.
4. In the new page, change `<PostRail post={…}>` and `<PostFoot me={…}>` to the post's position in `POSTS`.
5. Show it on Home and Field Notes by adding its position to the `ids` lists in `app/page.tsx` and `app/notes/page.tsx`.

**Share cards (the picture in WhatsApp and LinkedIn link previews):** each case study and post has its own card in `public/og/`; other pages use `public/og/home.jpg`. After adding a post or changing a title, remake them:

```bash
npm i -D playwright && npx playwright install chromium   # first time only
npm run build && npm start                                # terminal 1
node scripts/share-images.mjs                             # terminal 2, writes public/og/*.jpg
```

WhatsApp and LinkedIn remember old previews for a while. To check a new one straight away, share the link with `?v=2` on the end, or use LinkedIn's Post Inspector.

**Replace the CVs:** put the new files in `public/cv/` with the same names.

**Change a photo or screenshot:** replace the file in `public/assets/img/`, keeping the name, or add a new file and update its path in `ASSETS` in `lib/content.ts`.

## Deploy (Vercel + Namecheap)

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project**, pick the repository and deploy. Vercel detects Next.js and needs no settings.
3. In the project: **Settings → Domains**, add `emmanueladedeji.com` and `www.emmanueladedeji.com`.
4. In Namecheap: **Domain List → Manage → Advanced DNS**. Remove the parking records and add the records Vercel shows (usually an A record for `@` and a CNAME for `www`). Use Vercel's exact values.
5. In the project: **Analytics → Enable** to see which pages people visit. (Running locally, the browser console shows a 404 for `/_vercel/insights/script.js`; that file only exists on Vercel, so it's expected.)

Every push to the main branch updates the live site. Pushes to other branches get their own preview link first.
