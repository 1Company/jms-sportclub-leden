# 🏅 ClubLeden - Ledenadministratie voor Sportclubs

Simpele en moderne ledenadministratie voor sportverenigingen.

## Features

- **Ledenbeheer** - Alle leden op één plek met contactinfo en groepen
- **Contributie tracking** - Wie heeft betaald, wie is achterstallig
- **QR Check-in** - Leden scannen bij binnenkomst, aanwezigheid automatisch
- **Statistieken** - Wie komt het vaakst? Welke tijden populair?
- **Groepen** - Jeugd, senioren, competitie - organiseer je leden
- **Communicatie** - Email naar alle leden of gefilterd op groep

## Demo

- Homepage: `/`
- Admin dashboard: `/admin`
- QR Check-in scherm: `/checkin`

## Tech Stack

- Next.js 14 + TypeScript
- Tailwind CSS
- Prisma + SQLite

## Installatie

```bash
git clone https://github.com/1Company/jms-sportclub-leden.git
cd jms-sportclub-leden
npm install
npx prisma db push
npm run dev
```

## Deployment

1. Push naar GitHub
2. Connect met Vercel
3. Voeg `DATABASE_URL` toe
4. Deploy!

## QR Codes Genereren

Elk lid krijgt een unieke QR code met hun lidnummer. Print deze op een pasje of stuur per email.

## Licentie

MIT - Gemaakt door JMS 🎩
