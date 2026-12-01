-- The talking heads' quotes were "Quote TBD once clip received" placeholders; cleared until real quotes arrive.
-- Ruth's poster is re-rendered with her caption, as a JPEG like Nadia's.
UPDATE videos SET summary = '' WHERE slug IN ('talking-head-1', 'talking-head-2');
UPDATE videos SET poster_key = '/images/videos/ruth-clark.jpg' WHERE slug = 'talking-head-1';
