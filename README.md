# Project Wingman Starter (CMS Template)

Opinionated Next.js Static Export boilerplate with Decap CMS integration, built by One Buffalo Labs.

---

## New Project Setup Checklist

Complete these steps in order when bootstrapping a new repository from this template:

### 1. Repository & Package Info

- [ ] Update `package.json`:
  - `name`: `replace-with-your-project-name`
  - `description`: update to your project scope
  - `version`: reset to `0.1.0`
- [ ] Update this `README.md` header title and project overview.

### 2. GitHub Issue Labels Setup

- [ ] Open `labels.txt` in the root directory.
- [ ] Add your project name (e.g., `<project-name>`) to the list along with any project-specific labels.
- [ ] Run the setup script to import labels to the remote repository via the GitHub CLI:

  ```bash
  chmod +x scripts/setup-labels.sh
  ./scripts/setup-labels.sh
  ```

_(Keep `scripts/setup-labels.sh` and `labels.txt` committed so labels can be updated or reused later)._

### 3. Global Site Configuration

- [ ] Edit `src/config/site.ts`:
  - Update `name`, `shortName`, `titleTemplate`, and `description` (keep under 120 characters for clean mobile social cards).
  - Set production URL in `url`.
  - Configure or toggle `business` (set to `null` if not a local entity).
  - Populate initial keywords.
- [ ] Edit `next-sitemap.config.js`:
  - Replace `https://replace-with-your-site-url.com` with your production URL.
- [ ] Edit `src/data/socials.json`:
  - Replace handles and repository URLs with project-specific links.

### 4. Design System & Theming

- [ ] Update CSS custom properties / color scheme in `src/app/globals.css`.
- [ ] Update brand navigation links in `src/components/Header.tsx` and `src/components/Footer.tsx`.
- [ ] Update the `not-found.tsx` fallback page.

### 5. Graphic Assets (`public/`)

- [ ] Generate and drop favicons into `public/`:
  - `icon.svg` (SVG format)
  - `icon.png` (512x512 PNG)
  - `favicon-96x96.png` (96x96 PNG)
  - `apple-icon.png` (180x180 PNG)
- [ ] Create and export social share card (`1200x630` PNG) and save to:
  - `public/images/og-default.png`
- [ ] Update `public/manifest.json` (`name`, `short_name`, `theme_color`, `background_color`).

### 6. Layout & Structured Data (`src/app/layout.tsx`)

- [ ] Verify `JsonLd` component inclusion in `src/app/layout.tsx`. Pass `includeLocalBusiness={true}` if project is a local or physical entity.

### 7. Optional Cleanups

- [ ] Remove `.github/workflows` if not deploying to Cloudflare Pages, GitHub Pages, or using auto-image compression (`tinypng.yml`).
- [ ] Remove `.github/funding.yml` if private repo.
- [ ] If using Google Analytics, configure `GA_MEASUREMENT_ID` in `.env.local` or `src/lib/analytics.ts`.
- [ ] Duplicate `.env.example` to `.env.local` if using any local environment variables.
- [ ] Testing setup:
  - **Colocation convention**: Colocate test files directly next to the source code they test (e.g., `src/utils/metadata.test.ts` alongside `src/utils/metadata.ts`, `src/components/Header.test.tsx` alongside `src/components/Header.tsx`).
  - **Once test files are added**: remove `passWithNoTests: true` from `vitest.config.mts` to ensure CI fails if tests are ever accidentally missing.
  - **If automated testing is not needed**: remove Vitest (`vitest.config.mts`, `pnpm remove -D vitest @vitejs/plugin-react jsdom`, the `test` / `test:watch` scripts in `package.json`, and the test step in `.github/workflows/ci.yml`).

### 8. Redirects

#### Cloudflare Pages Edge Redirects

Place a `_redirects` file in `public/_redirects`. During static export, this is copied to `./out/_redirects` and executed directly by Cloudflare's edge:

```text
/old-path   /new-path   301

```

### 9. Content Management (CMS Branch Only)

- [ ] Ensure you are working off the `cms-template` branch.
- [ ] Set up a GitHub OAuth App in your developer settings to allow Decap CMS to authenticate and push commits.
- [ ] Set up your `TINYPNG_API_KEY` in GitHub Actions secrets so client image uploads are automatically resized and compressed.

---

## Development & Build Commands

```bash
# Install dependencies
pnpm install

# Run local development with Turbopack
pnpm dev:turbo

# Run linter & automatic fixes
pnpm run lint
pnpm run lint:fix

# Run tests with Vitest (single run or watch mode)
pnpm test
pnpm test:watch

# Production static export & post-build sitemap generation
pnpm run build
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Local CMS Testing (Optional)

If you are developing on the `cms-template` branch and need to test the admin panel locally:

1. Keep your Next.js development server (`pnpm dev` or `pnpm dev:turbo`) running in your first terminal.
2. Open a **second terminal** and start the local Decap proxy server:

```bash
npx decap-server
```

3. Navigate to [http://localhost:3000/admin](http://localhost:3000/admin) to use the CMS interface. Edits made here will save directly to your local file system.

### Testing Conventions

- **Colocation:** Place unit and component test files directly beside the source files they verify (`*.test.ts` or `*.test.tsx`).
  - `src/utils/metadata.test.ts` next to `src/utils/metadata.ts`
  - `src/components/Header.test.tsx` next to `src/components/Header.tsx`
- **Path Aliases:** Vitest respects the `@/*` alias mapped in `tsconfig.json` automatically via native `resolve.tsconfigPaths: true`.
- **Environment:** Vitest is configured with `jsdom` and `@vitejs/plugin-react` for component and DOM testing.

---

## Machine & Environment Setup

If setting up this project on a new workstation, ensure your environment handles the Node.js version requirements automatically.

### 1. Prerequisites

- **fnm (Fast Node Manager):** Required to isolate Node.js versions per shell session.
- **pnpm (v12+):** Primary package manager.

### 2. Machine Configuration (One-time Setup)

1. **Install `fnm` and Node versions:**

   ```powershell
   # Install fnm (via PowerShell or Scoop/Chocolatey)
   powershell -c "irm [https://fnm.vercel.app/install](https://fnm.vercel.app/install) | iex"

   # Install required Node versions
   fnm install 18
   fnm install 20

   # Set global default Node version (preserves legacy projects)
   fnm default 18
   ```

2. **Configure PowerShell Auto-Switching:**
   Open your PowerShell profile (`notepad $PROFILE`) and append:

   ```powershell
   fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression
   ```

3. **Verify Project Environment:**
   Navigate into the repository directory. `fnm` will automatically read `.nvmrc` and activate Node 20 for this terminal session:

   ```powershell
   cd path/to/{project-name}
   node -v # Should display v20.x.x
   pnpm install
   ```

> Built by [One Buffalo Labs](https://onebuffalolabs.com).
