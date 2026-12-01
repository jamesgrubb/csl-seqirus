-- Talking head 2 is Nadia Haddad's interview (Remotion project in video/, composition NadiaInterview).
-- The rendered video is in R2 at videos/nadia-haddad.mp4; the poster is a still rendered from it.
UPDATE videos SET title = 'Nadia Haddad', video_key = 'videos/nadia-haddad.mp4',
  poster_key = '/images/videos/nadia-haddad.jpg', duration_seconds = 11
  WHERE slug = 'talking-head-2';
