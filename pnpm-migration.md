# NPM to PNPM v11 Migration Log

This document records the exact steps taken to migrate the repository from `npm` to `pnpm` v11, configure the modern layout, and fix the local and CI execution environments.

---

## 1. Local Environment Setup

### Clean Up Old Lockfiles

To prevent dependency structure conflicts, the old npm lockfile and dependency folders were removed:

```bash
rm -rf node_modules package-lock.json

```

### Upgrade to pnpm v11

The global package manager environment was updated to the latest v11 branch to enable the newest dependency optimization engine:

```bash
pnpm add -g pnpm@11.12.0
source ~/.bashrc # Reloaded shell to map executable
pnpm -v          # Verified version is 11.12.0

```

### Fresh Installation

Reinstalled dependencies locally to generate a fresh, efficient `pnpm-lock.yaml` file:

```bash
pnpm install

```

---

## 2. Workspace & Supply Chain Configurations

`pnpm` v11 enforces strict default security configurations for security and build scripts. The project setup required explicit optimization parameters.

### Create `pnpm-workspace.yaml`

A workspace file was added to the root directory to control execution age policies and authorize critical third-party binary compilers utilized by Next.js and ESLint:

```yaml
minimumReleaseAge: 0

allowBuilds:
  sharp: true
  unrs-resolver: true
```

---

## 3. ESLint 9 Flat Config Resolution

The project's modern flat linting layout (`eslint.config.mjs`) required explicit access to base utility modules. The missing development dependencies were added directly to the project:

```bash
pnpm add -D @eslint/js typescript-eslint globals

```

---

## 4. GitHub Actions CI Configuration

The automated workflow was updated to provision `pnpm` natively, target Node 24 (resolving the Node 20 deprecation), and utilize strict frozen lockfile verification.

Updated `.github/workflows/ci.yml`:

```yaml
name: CI (Lint & Build)

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  ci:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '24'
          cache: 'pnpm'

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Lint
        run: pnpm run lint

      - name: Type check
        run: pnpm exec tsc --noEmit

      - name: Build
        run: pnpm run build
```

---

## 5. Summary of Modified Files

- **`package.json`**: Upgraded tracking properties, automatically mapping `packageManager: pnpm@11.12.0`.
- **`pnpm-lock.yaml`**: Added to tracking (replacing `package-lock.json`).
- **`pnpm-workspace.yaml`**: Created to manage global overrides and whitelist `sharp`/`unrs-resolver` builds.
- **`.github/workflows/ci.yml`**: Configured to run on a continuous integration stack with Node 24 and native `pnpm` store caching.
