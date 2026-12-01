-- The campaign line is set in title case: "Catch Yourself. Not the Flu."
-- Only replaces the original seeded value, so an editor's own change is kept.
UPDATE content SET value = 'Catch Yourself. Not the Flu.'
  WHERE key = 'hero.title' AND value = 'Catch yourself. Not the flu.';
