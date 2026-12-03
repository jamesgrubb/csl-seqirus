-- Ruth's caption is now "Practising frontline healthworker". The re-rendered interview is
-- uploaded under a new key so browsers don't keep the cached copy with the old caption.
UPDATE videos SET video_key = 'videos/ruth-clark-v2.mp4' WHERE slug = 'talking-head-1';
