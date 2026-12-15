# Лабораторна робота №5: Розгортання вебсайту

**Виконав:** Гром Олексій, група КБ-203

## Структура репозиторію

```
lab5/
├── index.html, style.css, script.js   # Частина 1 — статичний сайт (index.html у корені)
└── lab_2_react/                       # Частина 2 — React-застосунок (Vite)
```

## Розгортання на Vercel

| | Частина 1 (статичний сайт) | Частина 2 (React) |
|---|---|---|
| Framework Preset | Other | Vite |
| Root Directory | `./` | `lab_2_react` |
| Build Command | — | `npm run build` |
| Output Directory | — | `dist` |
| Install Command | — | `npm install` |

Після кожного `git push` у гілку `main` Vercel автоматично перезбирає та оновлює обидва сайти.
