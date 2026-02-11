# Zennie’s Diary

A highly animated, premium personal exam tracker built for Zenish (“Zennie”). Fully static, Vercel-ready, and powered by a public Google Sheet.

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

## Data Source (Google Sheets)

The app reads data from this public sheet:
- `data/sheetConfig.ts`

### Required Tabs and Columns

Create **four tabs** with the exact names below:

1. `progress` (single row)
   - Columns: `date`, `targetTotalQuestions`, `solvedTotal`, `targetToday`, `solvedToday`, `streakDays`, `mood`, `messageFromSharuq`
2. `subjects`
   - Columns: `name`, `target`, `solved`
3. `cuteLines`
   - Column: `line` (at least 40 rows)
4. `dailyLog`
   - Columns: `date`, `solved`, `note`

If any tab is empty or missing, the app falls back to `data/progressData.ts`.

## Daily Update Instructions

Update the Google Sheet only. The site pulls changes automatically.

For local fallback values (used only if the sheet is empty):
- Edit `data/progressData.ts`
