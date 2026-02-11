# Zennie’s Diary

A highly animated, premium personal exam tracker built for Zenish (“Zennie”). Fully static, Vercel-ready, and powered by a single editable data object.

## Local Development

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
```

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import the project in Vercel.
3. Use the default Next.js settings.
4. Deploy.

## Daily Update Instructions (Edit Only One File)

**Edit this file only:** `data/progressData.ts`

Update the values inside `progressData` every day:
- `date` (YYYY-MM-DD)
- `solvedToday` / `targetToday`
- `solvedTotal` / `targetTotalQuestions`
- `streakDays`
- `mood`
- `messageFromSharuq`
- `subjects` (solved / target)
- `dailyLog` (optional)
- `cuteLines` (keep at least 40 lines)

No other files need to change.
