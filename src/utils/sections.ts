import type { BlogPost } from './content';

/**
 * Newspaper sections. Every post belongs to exactly one section, worked out
 * from its slug, title, tags and WordPress categories. The original
 * /category/<slug>/ archives are untouched; sections live at /section/<slug>/.
 */
export interface Section {
  slug: string;
  name: string;
  description: string;
}

export const SECTIONS: Section[] = [
  {
    slug: 'news',
    name: 'News',
    description:
      'Industry developments, technology and market changes that affect electricians, contractors and the people who hire them.',
  },
  {
    slug: 'code-and-safety',
    name: 'Code & Safety',
    description:
      'Protective devices, grounding, standards and safe working practice: AFCI, GFCI, RCD, surge protection and what to check when something trips, sparks or overheats.',
  },
  {
    slug: 'wiring',
    name: 'Wiring',
    description:
      'Wire, cable, outlets, lighting and installation methods: how circuits are planned, sized, connected and run in homes and commercial buildings.',
  },
  {
    slug: 'tools',
    name: 'Tools',
    description:
      'Hand tools, meters and test equipment: what electricians carry, how to use it and whether to buy or rent.',
  },
  {
    slug: 'business',
    name: 'Business',
    description:
      'Running an electrical contracting business: marketing, invoicing, suppliers, manufacturers and the companies that serve the trade.',
  },
  {
    slug: 'careers',
    name: 'Careers',
    description:
      'Apprenticeships, licensing and working as an electrician in the US, Canada, Australia and beyond.',
  },
  {
    slug: 'solar-ev',
    name: 'Solar & EV',
    description:
      'Solar panels, energy efficiency, EV charging and the grid: the electrical side of the energy transition.',
  },
];

const bySlug = new Map(SECTIONS.map((s) => [s.slug, s]));

export function getSection(slug: string): Section {
  return bySlug.get(slug) ?? SECTIONS[0];
}

export function sectionUrl(slug: string): string {
  return `/section/${slug}/`;
}

// Order matters: the first rule that matches wins.
const RULES: { slug: string; test: RegExp; cats?: string[] }[] = [
  {
    slug: 'careers',
    test: /apprentice|emigrate|licensing-process|career|level-2-asp|why-electricians-are-essential|foreign-trained/,
  },
  {
    slug: 'solar-ev',
    test: /solar|photovolta|\bev\b|ev-charg|electric-vehicle|green-energy|sustainab|save-energy|energy-efficien|power-grid|virtual-future/,
  },
  {
    slug: 'tools',
    test: /tool|multimeter|test-equipment|smart-meters|read-your-electricity-meter/,
    cats: ['meters'],
  },
  {
    slug: 'code-and-safety',
    test: /safety|afci|gfci|rcd|rcbo|uzo|difavtomat|surge|breaker|tripping|grounding|earthing|\bfire\b|ul-certification|pue-standards|security-zones|burning|spark|protective/,
    cats: ['electricial-safety'],
  },
  {
    slug: 'business',
    test: /business|market-your|invoic|contractor|supply|wholesale|retail|fit-out|partner|manufacturer|customer-reviews|services|hooked-up|all-phase|trusted-electrician|newcastle|omnicable|kim-lighting|interlux|above-all|wave-electronics|service-wire|klein/,
    cats: ['business'],
  },
  {
    slug: 'wiring',
    test: /wir|cable|socket|outlet|connect|terminal|cross-section|install|lamp|\bled\b|light|heated-floor|meter|colou?r|renovation|upgrade|oven|deck|anchor-bolt|phase-power|electrical-projects/,
    cats: ['wiring', 'wire', 'cable', 'socket', 'installing', 'lighting', 'led', 'power-lines', 'loops'],
  },
];

const cache = new Map<string, string>();

export function sectionOf(post: BlogPost): string {
  const key = post.data.slug;
  const hit = cache.get(key);
  if (hit) return hit;
  const hay = `${post.data.slug} ${post.data.title} ${post.data.tags.join(' ')}`
    .toLowerCase()
    .replace(/\s+/g, '-');
  let found = 'news';
  for (const r of RULES) {
    if (r.test.test(hay) || (r.cats && post.data.categories.some((c) => r.cats!.includes(c)))) {
      found = r.slug;
      break;
    }
  }
  cache.set(key, found);
  return found;
}

export function postsInSection(posts: BlogPost[], slug: string): BlogPost[] {
  return posts.filter((p) => sectionOf(p) === slug);
}
