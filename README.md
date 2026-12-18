# Дмитрий Сандюк · медицинский массаж

Лендинг клиники медицинского массажа в Хайфе. Иврит (`/he`) и русский (`/ru`), запись — через WhatsApp.

Стек: Next.js (App Router), TypeScript, Tailwind 4, next-intl.

## Запуск

```bash
cp .env.example .env
npm install
npm run dev
```

## Проверки

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Устройство

- `src/app/[locale]` — layout и страница.
- `src/features/landing` — секции (`ui`), их состав и порядок (`lib`), фото (`pictures`).
- `src/lib/contact.ts` — телефон, адрес, ссылки WhatsApp и карт.
- `messages/he.json`, `messages/ru.json` — все тексты.
- `brand/` — брендбук, `design/prototype.html` — утверждённый черновик страницы.
- `docs/CONTENT.md` — что ещё не подтверждено.

Правила проекта — в `CLAUDE.md`.
