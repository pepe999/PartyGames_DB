-- Rename ACTIVITY to PANTOMIMA in ContentType enum
ALTER TYPE "ContentType" RENAME VALUE 'ACTIVITY' TO 'PANTOMIMA';

-- Update game name and slug from 'activity' to 'pantomima'
UPDATE "games"
SET name = 'Pantomima',
    slug = 'pantomima',
    "imageUrl" = '/images/games/pantomima.jpg'
WHERE slug = 'activity';
