# Dhyey Dumasia — Software Engineering Portfolio

A production-ready, static personal developer portfolio for **Dhyey Dumasia** (B.Tech CSE undergraduate at Vellore Institute of Technology, Vellore), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Features

- **Dynamic Accent Theme Switcher**: 4 persistent accent themes (Electric Cyan, Royal Violet, Emerald Green, Amber Gold) managed via CSS variables and `localStorage`, including a dynamic `DD` SVG favicon.
- **Floating Glassmorphism Navbar**: Active scroll-spy highlighting, smooth scrolling, resume link, theme selector, and `Ctrl+K` / `Cmd+K` search trigger with responsive mobile drawer.
- **Interactive Hero & Developer Object**: Animated role cycling, copyable `developer.ts` object, and quick links.
- **Interactive Terminal (`About` section)**: Supports `profile.json`, `philosophy.md`, and `skills.txt` tabs plus real command execution (`help`, `whoami`, `skills`, `projects`, `education`, `achievements`, `contact`, `resume`, `clear`) with Up/Down arrow history.
- **Technical Arsenal**: Category-filtered skill cards across languages, web development, databases, DevOps, core CS, and specialized GPU/AI technologies.
- **Featured Engineering Projects**: Custom animated SVG technical illustrations for HYPE (GPU Log Analyzer), Hospital Management & Emergency Bed Allocation System, and RIS-Assisted Wireless Federated Learning, complete with detailed architecture modals.
- **Command Palette (`Ctrl+K` / `Cmd+K`)**: Instant keyboard-navigable search across sections, projects, skills, education, certifications, contact links, and resume.
- **Static & Netlify-Ready**: Zero backend dependencies, includes `netlify.toml` and Google Drive resume integration.

## Tech Stack

- **Framework**: React 19 + Vite 6 + TypeScript
- **Styling**: Tailwind CSS v4 + CSS Variables
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Typography**: Space Grotesk, Inter, JetBrains Mono

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Netlify Deployment

The repository includes `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

Deploy by connecting your Git repository to Netlify (or dragging the `dist/` folder into Netlify Drop after running `npm run build`).

## Updating Portfolio Content

All personal information, CGPA, skills, projects, education, certifications, achievements, and contact links are stored in a single centralized configuration file:

- `src/data/portfolio.ts`

To update your resume links, update `resumeViewUrl` and `resumeDownloadUrl` in `src/data/portfolio.ts`.

---

## Author

**Dhyey Dumasia**
- GitHub: [@dhyey-dumasia](https://github.com/dhyey-dumasia)
- Portfolio: [dhyeydumasia.netlify.app](https://dhyeydumasia.netlify.app/)
- LinkedIn: [Dhyey Dumasia](https://www.linkedin.com/in/dhyey-dumasia-6b789931b/)
