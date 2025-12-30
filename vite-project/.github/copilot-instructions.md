# Copilot Instructions for Vite + React + TypeScript Project

## Project Architecture

This is a modern React 19.2 application using Vite 7 as the build tool and SWC for Fast Refresh (instead of Babel). The entry point is [index.html](../index.html) which loads [src/main.tsx](../src/main.tsx) as an ES module.

**Key Stack:**
- React 19.2 with TypeScript 5.9
- Vite 7 with `@vitejs/plugin-react-swc` for Fast Refresh
- ESLint 9 with flat config format
- Strict TypeScript mode enabled

## Development Workflows

**Start development server:**
```bash
npm run dev
```
Opens dev server with HMR at http://localhost:5173 (default port)

**Build for production:**
```bash
npm run build
```
Runs TypeScript type checking (`tsc -b`) first, then creates optimized build in `dist/`

**Lint code:**
```bash
npm run lint
```
Uses ESLint 9 flat config from [eslint.config.js](../eslint.config.js)

**Preview production build:**
```bash
npm run preview
```

## TypeScript Configuration

Uses project references architecture with split configs:
- [tsconfig.json](../tsconfig.json): References child configs
- [tsconfig.app.json](../tsconfig.app.json): App source in `src/` with strict mode, bundler resolution
- [tsconfig.node.json](../tsconfig.node.json): Node/build config for Vite

**Critical compiler options in tsconfig.app.json:**
- `verbatimModuleSyntax: true` - Use explicit `type` imports for type-only imports
- `allowImportingTsExtensions: true` - Can import `.tsx` extensions
- `noEmit: true` - Vite handles transpilation, TypeScript only for type checking
- `jsx: "react-jsx"` - Use automatic JSX runtime (no need to import React in components)

## Code Conventions

**Import patterns:**
```tsx
// React hooks - import only what you need
import { useState, useEffect } from 'react'

// Component file extensions MUST be .tsx (TypeScript enforces this)
import App from './App.tsx'

// Asset imports work directly (Vite handles these)
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'  // Public assets use / prefix
```

**Component structure (see [src/App.tsx](../src/App.tsx)):**
- Functional components with hooks
- No need to import React for JSX (automatic runtime)
- Default export for components

**Styling:**
- Component-level CSS files (e.g., [src/App.css](../src/App.css))
- Global styles in [src/index.css](../src/index.css)
- Import CSS directly in components

## ESLint Configuration

Uses ESLint 9 flat config format in [eslint.config.js](../eslint.config.js):
- Global ignores: `dist/` folder
- Applies to `.ts` and `.tsx` files only
- Includes react-hooks and react-refresh Vite plugin rules
- Browser globals enabled

**Note:** The README suggests upgrading to type-aware lint rules for production apps by using `recommendedTypeChecked` instead of basic `recommended` config.

## Project Structure

```
src/
  ├── main.tsx          # Entry point, renders App with StrictMode
  ├── App.tsx           # Root component
  ├── App.css           # Component styles
  ├── index.css         # Global styles
  └── assets/           # Static assets (images, fonts, etc.)
public/                 # Public static assets (served at /)
```

## Important Notes

- **SWC vs Babel:** This project uses SWC for compilation, which is incompatible with React Compiler (experimental feature)
- **Vite HMR:** Save files to trigger Hot Module Replacement - no manual refresh needed
- **Type Safety:** Strict TypeScript mode is enabled; unused locals and parameters will error
- **React 19:** Using latest React version - be aware of any breaking changes from earlier versions
