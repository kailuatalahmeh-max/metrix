# Metrix

A small app to save my work jobs (customer, product, region, meters)
and see my statistics, so I can compare them with my accountant.

تطبيق صغير لحفظ أعمالي (الزبون، المنتج، المنطقة، الأمتار) ورؤية إحصائياتي، حتى أقارنها مع المحاسب.

## 📖 Docs / التوثيق

| Language | Link |
| --- | --- |
| English | [docs/en/README.md](docs/en/README.md) |
| العربية | [docs/ar/README.md](docs/ar/README.md) |

## Stack

| Folder       | What it is                                               | Port |
| ------------ | -------------------------------------------------------- | ---- |
| `metrix-web` | Website — React 19 (Vite), TypeScript, Zustand, Tailwind | 3000 |
| `metrix-api` | API — NestJS, TypeScript, Prisma 7                       | 3001 |
| (Docker)     | Database — PostgreSQL 18                                 | 5432 |

## Quick start

```bash
docker compose up -d

cd metrix-api && cp .env.example .env && npm install && npm run prisma:migrate
npm run start:dev           # http://localhost:3001

# in a second terminal
cd metrix-web && cp .env.example .env && npm install
npm run dev                 # http://localhost:3000
```

More details are in the docs above.
