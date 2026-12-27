CREATE TABLE projects (
  position INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  github TEXT NOT NULL,
  icon TEXT NOT NULL,
  appstore TEXT,
  msstore TEXT,
  framework TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('application', 'service', 'script')),
  deprecated INTEGER NOT NULL CHECK (deprecated IN (0, 1)),
  ai INTEGER NOT NULL CHECK (ai IN (0, 1)),
  description_zh TEXT NOT NULL,
  description_en TEXT NOT NULL,
  language TEXT NOT NULL CHECK (json_type(language) = 'array'),
  platform TEXT NOT NULL CHECK (json_type(platform) = 'array'),
  components TEXT CHECK (json_type(components) = 'array')
) STRICT;

CREATE TABLE destinations (
  slug TEXT PRIMARY KEY,
  position INTEGER NOT NULL UNIQUE,
  title_zh TEXT NOT NULL,
  title_en TEXT NOT NULL,
  country_zh TEXT NOT NULL,
  country_en TEXT NOT NULL,
  cover TEXT
) STRICT;

CREATE TABLE days (
  destination TEXT NOT NULL REFERENCES destinations(slug) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  position INTEGER NOT NULL,
  cover TEXT,
  PRIMARY KEY (destination, slug),
  UNIQUE (destination, position)
) STRICT;

CREATE TABLE featured (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  destination TEXT NOT NULL,
  day TEXT NOT NULL,
  cover TEXT NOT NULL,
  title_zh TEXT NOT NULL,
  title_en TEXT NOT NULL,
  place_zh TEXT NOT NULL,
  place_en TEXT NOT NULL,
  alt_zh TEXT NOT NULL,
  alt_en TEXT NOT NULL,
  FOREIGN KEY (destination, day) REFERENCES days(destination, slug)
) STRICT;
