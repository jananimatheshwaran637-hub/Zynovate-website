// Brand helpers: display name and hero copy.

export const DEFAULT_HERO = {
  heading: 'Turn Your Ideas Into Reality',
  subtitle: 'Learn modern technologies, build amazing projects and deploy your skills with us.',
};

// Hero texts that were seeded into the database before the redesign. If the admin never
// changed them, the new default copy is shown instead of the old wording.
const LEGACY_HEADINGS = ['BUILD YOUR FUTURE WITH ZYNOVATE TECHNOLOGIES'];
const LEGACY_SUBTITLES = ['Learn Practical Skills. Build Real-World Projects. Develop Your Future.'];

const clean = (value) => String(value ?? '').trim();

export function resolveHero(settings = {}) {
  const heading = clean(settings.hero_heading);
  const subtitle = clean(settings.hero_subtitle);
  return {
    heading: !heading || LEGACY_HEADINGS.includes(heading) ? DEFAULT_HERO.heading : heading,
    subtitle: !subtitle || LEGACY_SUBTITLES.includes(subtitle) ? DEFAULT_HERO.subtitle : subtitle,
  };
}

/** "ZYNOVATE TECHNOLOGIES" -> "Zynovate Technologies" (mixed-case names are left untouched). */
export function displayName(value, fallback = 'Zynovate Technologies') {
  const name = clean(value) || fallback;
  if (name !== name.toUpperCase()) return name;
  return name.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());
}

/** Splits "Zynovate Technologies" into ["Zynovate", "Technologies"] for the two-line logo/heading. */
export function splitBrand(value) {
  const name = displayName(value);
  const idx = name.indexOf(' ');
  return idx === -1 ? [name, ''] : [name.slice(0, idx), name.slice(idx + 1)];
}
