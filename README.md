# Sudha Kumari — Personal Portfolio

A clean, modern personal portfolio website for Sudha Kumari, AI Experience Designer. Built with pure HTML, CSS, and vanilla JavaScript — no frameworks, no build tools, zero dependencies.

## Live Site

**[https://sudhakumari34.github.io/Sudha_Profile/](https://sudhakumari34.github.io/Sudha_Profile/)**

## Features

- **Responsive** — works on mobile, tablet, and desktop
- **Dark / Light mode** — with preference saved to `localStorage`
- **Smooth scroll animations** — via `IntersectionObserver`
- **Sections**: Hero · Stats · Experience Timeline · Skills · Education · Contact · Selected Work
- **6 project case study pages** with full detail layout
- **GitHub Pages ready** — single directory, no build step

## Project Case Studies

| Page | Project |
|---|---|
| `projects/hersheys-impact-analysis.html` | Hershey's Impact Analysis Application |
| `projects/printfrill.html` | Printfrill — Athena AI Site Monitoring |
| `projects/skipq.html` | Understanding the Adoption Gap of SkipQ |
| `projects/revit-electrical.html` | Revit Electrical |
| `projects/crawford-fsls.html` | Crawford FSLS Application |
| `projects/jj-customer-connect.html` | J&J Customer Connect |

## Deployment (GitHub Pages)

This site is deployed via GitHub Pages from the `main` branch root.

Go to: **Settings → Pages → Source: Deploy from branch → Branch: main → / (root)**

## Customizing

| What to change | Where |
|---|---|
| Bio, job title | `index.html` → Hero section |
| Social media links | `index.html` → `.social-links` and Contact section |
| Work experience | `index.html` → `#experience` section |
| Project case studies | `projects/*.html` |
| Email address | `script.js` → `mailto:` line |
| Accent color | `style.css` → `--accent` CSS variable |
| Profile photo | Replace `.avatar-placeholder` div with an `<img>` tag |
