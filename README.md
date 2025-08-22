# Muqtada's CSE3CWA Assignment 1 — Tabs Builder (Next.js + TypeScript)

> Student: **Muqtada Al-Abbooda** · **21611156**


A Next.js App Router project that generates **inline CSS + vanilla JS** HTML for a tabbed interface suitable for Moodle LMS.

## Quick start
```bash
npm install
npm run dev
# open http://localhost:3000
```

Update your details on **About** → they appear on every page (top-left badge & footer).

## What this implements (mapped to marking guide)

### User Interface (4 marks)
- Navigation bar (top), **Header**, **Footer**, and an **About** page
- Student number displayed in the **top-left** of every page (update on About)
- Breadcrumbs under the header
- Accessibility: ARIA roles, labels, keyboard support for tabs

### Themes (3 marks)
- **Light/Dark** theme toggle with persistence (localStorage)
- Respects system preference on first load

### Hamburger / Kebab Menu (3 marks)
- Mobile menu with **CSS transform** animation on the hamburger (lines rotate into an ×)

### Tabs Page – operations (6 marks)
- Create **up to 15** tabs with **＋** and **－**
- **Headings editable**, **content editable** (supports HTML)
- Tabs stored in **localStorage**
- Keyboard navigation (Left/Right)

### Output Button (6 marks)
- Generates a **single HTML file** with **only inline CSS** (no classes) and minimal JS
- **Copy** or **Download** `hello.html`
- Presets for **1**, **3**, and **5** tabs to demonstrate in your video

### GitHub (3 marks)
- Use this branching plan:
  - `main`
  - `feature/theme-toggle`
  - `feature/menu-hamburger`
  - `feature/tabs-builder`
- Make **several small commits** on each feature branch and open PRs into `main`
- Ensure `.gitignore` excludes `node_modules`
- Keep this **README** up to date with any changes you make

## Cookies (Navigation memory)
The app stores a cookie `cwa-last-route` with the last page you visited. When you revisit `/`, it redirects you to that page.

## About page requirements
- Your **name**
- Your **student number**
- A **video** link showing how to use the website (3–8 min). The video section will render your link in a `<video>` tag if it is a direct mp4; for YouTube/Stream include the link in the README as well.

## Accessibility notes
- Tabs use `role="tablist"`, `role="tab"`, `role="tabpanel"` and `aria-selected`
- Buttons are reachable by keyboard; arrow keys change tab focus in the generated output

## What to record for the video
1. Toggle **Light/Dark** theme
2. Show **hamburger** animation on mobile width (or narrow your browser)
3. On **Tabs**:
   - Add/remove tabs (show limit at 15)
   - Edit headings and content
   - Generate output and open the downloaded `hello.html`
4. Show presets: **1**, **3**, **5** tabs
5. Show cookie-based "remember last page" by navigating, reloading, and landing back on the same page
6. Mention accessibility features used

## Submission
- Zip your repository (exclude `node_modules`)
- Include screenshots of your **commits** and **branches**
- Upload your **video**, **code zip**, and **screenshots** to LMS

---

Built by Muqtada for CSE3CWA  Assignment 1.