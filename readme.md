# Database - Společenské hry online

## Přehled

Tato složka obsahuje kompletní konfiguraci databáze pro aplikaci společenských her online.

## Technologie

- **Databázový systém**: PostgreSQL 15+
- **ORM**: Prisma
- **Migrace**: Prisma Migrate

## Struktura

```
database/
├── prisma/
│   ├── schema.prisma      # Databázové schéma
│   ├── migrations/        # Historie migrací
│   └── seed.ts           # Seed data (výchozí hry, otázky)
└── readme.md             # Tato dokumentace
```

## Databázové schéma

### Hlavní entity

#### User (Uživatel)
- **Účel**: Registrovaní uživatelé přes Google OAuth
- **Klíčové atributy**: googleId, email, name, avatar
- **Relace**: Historie her, oblíbené hry, vlastní obsah

#### Game (Hra)
- **Účel**: Definice jednotlivých her
- **Typy**: static (statické zobrazení), online (multiplayer)
- **Klíčové atributy**: název, pravidla, typ, kategorie, počet hráčů
- **Příklady**: "Máme rádi Česko", "Activity", "Hádání filmů"

#### GameContent (Herní obsah)
- **Účel**: Otázky, slova, úkoly pro jednotlivé hry
- **Typy**: question, activity, proverb, emoji_movie
- **JSONB struktura**: Flexibilní obsah podle typu
- **Komunitní obsah**: Možnost přidávání uživateli

#### GameRoom (Herní místnost)
- **Účel**: Multiplayer lobby pro online hry
- **Klíčové atributy**: roomCode (unikátní 8 znaků), status, nastavení
- **Stavy**: waiting, playing, finished

#### RoomPlayer (Hráč v místnosti)
- **Účel**: Hráči připojení v místnosti
- **Klíčové atributy**: team (A/B/spectator), isConnected

#### GameHistory (Historie her)
- **Účel**: Záznamy odehraných her pro statistiky
- **JSONB result**: Skóre týmů, statistiky, vítěz

#### FavoriteGame (Oblíbené hry)
- **Účel**: M:N vztah mezi uživateli a oblíbenými hrami

## Instalace a nastavení

### Předpoklady
- PostgreSQL 15+ nainstalované
- Node.js 20+

### Kroky

1. **Vytvoření databáze**
```bash
sudo -u postgres psql
CREATE DATABASE gamesapp;
CREATE USER gamesapp_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE gamesapp TO gamesapp_user;
\q
```

2. **Konfigurace připojení**
Vytvořte `.env` soubor v kořenové složce s:
```env
DATABASE_URL="postgresql://gamesapp_user:your_password@localhost:5432/gamesapp?schema=public"
```

3. **Instalace Prisma**
```bash
npm install -D prisma
npm install @prisma/client
```

4. **Inicializace Prisma**
```bash
npx prisma init
```

5. **Spuštění migrací**
```bash
npx prisma migrate dev
```

6. **Naplnění seed daty**
```bash
npx prisma db seed
```

## Příklady JSONB struktur

### GameContent.content - Otázka (Máme rádi Česko)
```json
{
  "question": "Kolik obyvatel má Česká republika?",
  "answers": [
    "Asi 8 milionů",
    "Asi 10,5 milionu",
    "Asi 15 milionů",
    "Asi 5 milionů"
  ],
  "correctAnswer": 1,
  "explanation": "Česká republika má přibližně 10,5 milionu obyvatel (2024)."
}
```

### GameContent.content - Activity slovo
```json
{
  "word": "Fotbalista Lionel Messi",
  "category": "personality",
  "allowedMethods": ["explain", "draw", "pantomime"]
}
```

### GameRoom.settings
```json
{
  "rounds": 10,
  "timePerQuestion": 30,
  "categories": ["geography", "history", "sport"],
  "difficulty": "medium"
}
```

### GameHistory.result
```json
{
  "teamA": {
    "name": "Borci",
    "score": 85,
    "correctAnswers": 17
  },
  "teamB": {
    "name": "Šikovní",
    "score": 62,
    "correctAnswers": 12
  },
  "duration": 1234,
  "winner": "teamA"
}
```

## Migrace

### Vytvoření nové migrace
```bash
npx prisma migrate dev --name description_of_changes
```

### Aplikace migrací v produkci
```bash
npx prisma migrate deploy
```

### Reset databáze (vývoj)
```bash
npx prisma migrate reset
```

## Prisma Studio

Pro vizuální správu databáze:
```bash
npx prisma studio
```
Otevře se na `http://localhost:5555`

## Backup

### Vytvoření zálohy
```bash
pg_dump -U gamesapp_user gamesapp > backup_$(date +%Y%m%d).sql
```

### Obnovení ze zálohy
```bash
psql -U gamesapp_user gamesapp < backup_20241213.sql
```

### Automatické zálohy (cron)
```bash
# Přidat do crontab
0 2 * * * pg_dump -U gamesapp_user gamesapp > /backups/gamesapp_$(date +\%Y\%m\%d).sql
```

## Optimalizace

### Indexy
Důležité indexy pro výkon:
- `User.googleId` - UNIQUE index
- `User.email` - UNIQUE index
- `GameRoom.roomCode` - UNIQUE index
- `GameContent.gameId` - Index pro rychlé dotazy
- `GameHistory.userId` - Index pro uživatelské statistiky

### Connection Pooling
Doporučená konfigurace v `DATABASE_URL`:
```
postgresql://user:password@localhost:5432/db?schema=public&connection_limit=10&pool_timeout=20
```

## Seed data

### Výchozí obsah
- 1x Hra "Máme rádi Česko"
- 50+ otázek různých kategorií (geografie, historie, sport, kultura)
- Kategorie: география, historie, sport, kultura, věda, zábava

### Spuštění seed
```bash
npx prisma db seed
```

## Údržba

### Kontrola stavu
```bash
# Prisma status
npx prisma migrate status

# PostgreSQL status
sudo systemctl status postgresql
```

### Vyčištění starých záznamů
Doporučené mazání starých GameRoom po 7 dnech:
```sql
DELETE FROM "GameRoom"
WHERE status = 'finished'
AND "finishedAt" < NOW() - INTERVAL '7 days';
```

## Bezpečnost

- Nikdy necommitujte `.env` soubor
- Používejte silná hesla pro databázového uživatele
- V produkci používejte SSL připojení
- Pravidelné backupy
- Omezené oprávnění pro databázového uživatele

## Souvislosti

- **Backend**: Připojení přes Prisma Client
- **Migrace**: Verzované v Git, aplikované pomocí Prisma Migrate
- **Monitoring**: Doporučeno pgAdmin nebo Prisma Studio

## Další kroky

Po vytvoření databázové struktury:
1. Nastavte backend pro připojení k DB
2. Implementujte API endpointy
3. Vytvořte seed data pro testování
4. Nastavte automatické backupy

## Kontakt

Pro otázky ohledně databáze kontaktujte tech lead projektu.
