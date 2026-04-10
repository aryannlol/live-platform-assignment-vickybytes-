# Live Event Platform

## Project Overview

A responsive frontend-only live event platform built with Next.js and Tailwind CSS.

It includes:

- Event listing landing page with 15 event cards
- Search + filter controls (category and trending)
- Like/share/view interactions on each card
- Dynamic event streaming page (`/event/[id]`) with:
  - Responsive livestream video section
  - Local simulated live chat UI (with auto-scroll)
  - Event description section

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open in browser:

```bash
http://localhost:3000
```

## Build for Production

```bash
npm run build
npm run start
```

## Deployment

- Code Hosting: GitHub
- App Hosting: Vercel (connected to GitHub)

### 1) Publish this project to GitHub

If you are starting from scratch, run these commands from the project root:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

If git is already initialized locally, only run:

```bash
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

This project includes CI at `.github/workflows/ci.yml`.
On every push and pull request, GitHub Actions will run lint and build checks.

Useful checks before pushing:

```bash
npm run lint
npm run build
```

### 2) Deploy to production from GitHub (Vercel)

1. Go to Vercel and choose **Add New Project**.
2. Import your GitHub repository.
3. Keep framework as **Next.js**.
4. Click **Deploy**.

After that, each push to `main` will auto-deploy.

### 3) Add deployment URL

Update this README with your live URL after first deployment.

## Folder Structure

```text
app/
  page.tsx
  event/[id]/page.tsx
  layout.tsx
  globals.css
components/
  EventCard.tsx
  EventListing.tsx
  ChatBox.tsx
data/
  events.ts
```
