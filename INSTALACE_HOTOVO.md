# ✅ Lokální instalace databáze - HOTOVO

## Co bylo provedeno

### 1. PostgreSQL instalace
- ✅ Nainstalován PostgreSQL 15.15 přes Homebrew
- ✅ Služba spuštěna: `brew services start postgresql@15`
- ✅ PostgreSQL běží na portu 5432

### 2. Databáze a uživatel
- ✅ Vytvořena databáze: `gamesapp`
- ✅ Vytvořen uživatel: `gamesapp_user`
- ✅ Heslo: `gamesapp2024`
- ✅ Přidělena všechna oprávnění

### 3. Node.js aktualizace
- ✅ Nainstalován Node.js 20.19.6 přes nvm
- ✅ npm 10.8.2
- ✅ Nastaven jako výchozí verze

### 4. Prisma setup
- ✅ Vytvořen `.env` soubor s DATABASE_URL
- ✅ Vytvořen `package.json` s dependencies
- ✅ Vytvořen `tsconfig.json` pro TypeScript
- ✅ Nainstalovány npm závislosti
- ✅ Vygenerován Prisma Client

### 5. Databázová struktura
- ✅ Spuštěna migrace `init`
- ✅ Vytvořeny tabulky:
  - users
  - games
  - game_content
  - game_rooms
  - room_players
  - game_histories
  - favorite_games

### 6. Seed data
- ✅ Vytvořeno 2 hry:
  1. **Máme rádi Česko** (kvízová hra)
  2. **Activity** (párty hra)

- ✅ Vytvořeno 41 herních obsahů:
  - **21 otázek** pro "Máme rádi Česko":
    - 5 otázek geografie
    - 4 otázky historie
    - 4 otázky sport
    - 3 otázky kultura
    - 3 otázky věda
    - 2 otázky zábava

  - **20 slov** pro "Activity":
    - 4 osobnosti
    - 4 věci
    - 4 činnosti
    - 4 místa
    - 4 povolání

## Přístup k databázi

### Připojovací údaje
```
Host: localhost
Port: 5432
Database: gamesapp
Username: gamesapp_user
Password: gamesapp2024
```

### Connection String
```
postgresql://gamesapp_user:gamesapp2024@localhost:5432/gamesapp?schema=public
```

## Prisma Studio

Vizuální správa databáze je dostupná na:
```
http://localhost:5555
```

Spustit pomocí:
```bash
npx prisma studio
```

## Užitečné příkazy

### PostgreSQL
```bash
# Připojení k databázi
psql -U gamesapp_user -d gamesapp

# Zobrazení tabulek
\dt

# Ukončení
\q
```

### Prisma
```bash
# Vygenerování klienta
npx prisma generate

# Spuštění migrací
npx prisma migrate dev

# Reset databáze (smaže všechna data!)
npx prisma migrate reset

# Seed data
npx prisma db seed

# Prisma Studio
npx prisma studio
```

### Restart PostgreSQL
```bash
brew services restart postgresql@15
```

## Další kroky

1. **Backend setup** - Nastavit Express.js backend v `PartyGames_BE`
2. **Frontend setup** - Nastavit React frontend v `PartyGames_FE`
3. **Google OAuth** - Získat credentials z Google Cloud Console

## Soubory vytvořené během instalace

```
PartyGames_DB/
├── .env                    # Konfigurační soubor (DATABASE_URL)
├── package.json            # npm závislosti
├── tsconfig.json          # TypeScript konfigurace
├── node_modules/          # Instalované balíčky
├── prisma/
│   ├── schema.prisma      # Databázové schéma
│   ├── seed.ts           # Seed data skript
│   └── migrations/       # Databázové migrace
│       └── 20251217155742_init/
│           └── migration.sql
└── scripts/
    └── init-db.sql       # SQL inicializační skript

```

---

**Datum instalace:** 17. prosince 2024
**Status:** ✅ KOMPLETNÍ
**Databáze:** gamesapp (PostgreSQL 15.15)
**Hry v databázi:** 2
**Herní obsah:** 41 záznamů
