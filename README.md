# Section Library

Open-source, copy-paste page sections for Next.js. Browse sections on the site, tweak props in a live playground, and use them in your own projects.

Separate from the MonsoonSun monorepo.

## Structure

```
sections/              # Section components (the library source)
lib/sections/          # Registry + playground prop definitions
components/playground/ # Live prop editor UI
app/                   # Public site (gallery + /sections/[slug] playgrounds)
.storybook/            # Optional — local dev only, not deployed
```

## Commands

```bash
pnpm dev              # Public site (http://localhost:3000)
pnpm build            # Production build — deploy this
pnpm start            # Run production build locally
pnpm lint             # ESLint

# Optional local dev tooling (not part of the public site):
pnpm storybook        # http://localhost:6006
```

## Adding a section

1. Create `sections/<name>/<Name>Section.tsx`
2. Register it in `lib/sections/` with default props and editable fields
3. Export from `sections/index.ts`
4. The gallery and `/sections/<slug>` playground are generated from the registry

## Deploy

Deploy the Next.js app as a single site (Vercel, Netlify, etc.):

- **Build command:** `pnpm build`
- **Output:** Next.js default (no custom static dir)

Storybook is for local development and testing — you do not need to deploy it separately.

## Workflow for users

1. Visit the site and open a section playground
2. Adjust props in the sidebar
3. Copy the component from the repo (npm package coming later)
