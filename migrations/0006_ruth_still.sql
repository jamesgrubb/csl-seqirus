-- Talking head 1 is Ruth Clark's interview (Remotion project in video/, composition RuthInterview).
-- The poster is a still rendered from it, kept in public/ until R2 is enabled.
UPDATE videos SET title = 'Ruth Clark', poster_key = '/images/videos/ruth-clark.webp', duration_seconds = 40
  WHERE slug = 'talking-head-1';
