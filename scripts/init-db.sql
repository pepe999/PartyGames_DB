-- ============================================
-- Inicializační SQL skript pro PostgreSQL
-- Aplikace: Společenské hry online
-- ============================================

-- Vytvoření databáze (spustit jako postgres superuser)
-- CREATE DATABASE gamesapp;

-- Vytvoření databázového uživatele
-- CREATE USER gamesapp_user WITH PASSWORD 'your_secure_password_here';

-- Přidělení oprávnění
-- GRANT ALL PRIVILEGES ON DATABASE gamesapp TO gamesapp_user;

-- Připojení k databázi gamesapp
-- \c gamesapp

-- Přidělení oprávnění na schéma (po připojení k DB)
GRANT ALL ON SCHEMA public TO gamesapp_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO gamesapp_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO gamesapp_user;

-- Nastavení default oprávnění pro budoucí tabulky
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO gamesapp_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO gamesapp_user;

-- Vytvoření rozšíření pro UUID (pokud není)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Vytvoření rozšíření pro full-text search (volitelně)
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ============================================
-- INDEXY PRO OPTIMALIZACI (vytvoří Prisma, ale můžete přidat vlastní)
-- ============================================

-- Tyto indexy vytvoří automaticky Prisma Migrate, ale jsou zde pro referenci

-- Index pro rychlé vyhledávání her podle názvu
-- CREATE INDEX IF NOT EXISTS games_name_trgm_idx ON games USING gin(name gin_trgm_ops);

-- Index pro vyhledávání obsahu podle textu
-- CREATE INDEX IF NOT EXISTS game_content_search_idx ON game_content USING gin(to_tsvector('english', content::text));

-- ============================================
-- CLEANUP FUNKCE
-- ============================================

-- Funkce pro automatické čištění starých dokončených místností (7 dní)
CREATE OR REPLACE FUNCTION cleanup_old_rooms()
RETURNS void AS $$
BEGIN
  DELETE FROM game_rooms
  WHERE status = 'FINISHED'
  AND finished_at < NOW() - INTERVAL '7 days';
END;
$$ LANGUAGE plpgsql;

-- Funkce pro automatické čištění odpojených hráčů ve starých místnostech
CREATE OR REPLACE FUNCTION cleanup_disconnected_players()
RETURNS void AS $$
BEGIN
  DELETE FROM room_players rp
  USING game_rooms gr
  WHERE rp.room_id = gr.id
  AND gr.status = 'WAITING'
  AND gr.created_at < NOW() - INTERVAL '24 hours'
  AND rp.is_connected = false;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- POZNÁMKY K POUŽITÍ
-- ============================================

-- 1. Tento skript slouží k základní inicializaci databáze
-- 2. Po spuštění tohoto skriptu je třeba spustit Prisma migrace:
--    npx prisma migrate dev --name init
-- 3. Poté naplnit databázi seed daty:
--    npx prisma db seed
-- 4. Pro automatické čištění nastavte cron job (viz INSTALACE.md)

-- ============================================
-- UŽITEČNÉ DOTAZY PRO ÚDRŽBU
-- ============================================

-- Zobrazit velikost databáze
-- SELECT pg_size_pretty(pg_database_size('gamesapp'));

-- Zobrazit velikost jednotlivých tabulek
-- SELECT
--   schemaname,
--   tablename,
--   pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
-- FROM pg_tables
-- WHERE schemaname = 'public'
-- ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;

-- Počet záznamů v hlavních tabulkách
-- SELECT
--   'users' as table_name, COUNT(*) as count FROM users
-- UNION ALL
-- SELECT 'games', COUNT(*) FROM games
-- UNION ALL
-- SELECT 'game_content', COUNT(*) FROM game_content
-- UNION ALL
-- SELECT 'game_rooms', COUNT(*) FROM game_rooms
-- UNION ALL
-- SELECT 'room_players', COUNT(*) FROM room_players
-- UNION ALL
-- SELECT 'game_histories', COUNT(*) FROM game_histories;

-- Aktivní místnosti
-- SELECT COUNT(*) as active_rooms
-- FROM game_rooms
-- WHERE status IN ('WAITING', 'PLAYING');

-- Nejpopulárnější hry (podle počtu odehraných her)
-- SELECT
--   g.name,
--   COUNT(gh.id) as play_count
-- FROM games g
-- LEFT JOIN game_histories gh ON g.id = gh.game_id
-- GROUP BY g.id, g.name
-- ORDER BY play_count DESC;
