import { routesData } from '../data/dreamlineData';

export interface SeoRouteEntry {
  origin: string;
  destination: string;
  fare: string;
  duration: string;
  slug: string;
  path: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export function slugifyTown(town: string): string {
  return town
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function routeToSlug(origin: string, destination: string): string {
  return `${slugifyTown(origin)}-to-${slugifyTown(destination)}`;
}

export const ALL_SEO_ROUTES: SeoRouteEntry[] = (() => {
  const seen = new Set<string>();
  const list: SeoRouteEntry[] = [];
  for (const r of routesData) {
    const slug = routeToSlug(r.origin, r.destination);
    if (!seen.has(slug)) {
      seen.add(slug);
      list.push({
        origin: r.origin,
        destination: r.destination,
        fare: r.fare,
        duration: r.duration,
        slug,
        path: `/${slug}`,
      });
    }
  }
  return list;
})();

export function findRouteByPathname(pathname: string): SeoRouteEntry | null {
  const clean = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!clean) return null;
  const exact = ALL_SEO_ROUTES.find((r) => r.slug === clean);
  if (exact) return exact;

  // Support arbitrary "<origin>-to-<destination>" URLs for indexing
  const parts = clean.split('-to-');
  if (parts.length === 2 && parts[0] && parts[1]) {
    const toTitle = (s: string) =>
      s
        .split('-')
        .filter(Boolean)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
    return {
      origin: toTitle(parts[0]),
      destination: toTitle(parts[1]),
      fare: '1200 - 2500',
      duration: '5–9 hours',
      slug: clean,
      path: `/${clean}`,
    };
  }
  return null;
}

export const SEO_FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'faq-how-to-book',
    question: 'How do I book a Dreamline Express bus ticket online?',
    answer:
      'Enter your departure town, destination, and travel date on the home search form, then click Search Bus. Pick an upcoming coach departure, choose your preferred VIP, Business, or Normal seat on the live seat map, enter your boarding and drop-off point (or type a custom pick-up/drop-off stage), fill in passenger details, and click Proceed to Pay to complete your booking request directly via WhatsApp (+254 710 492 539).',
  },
  {
    id: 'faq-custom-points',
    question: 'Can I request a custom pick-up or drop-off point along the highway?',
    answer:
      'Yes. In addition to official Dreamline terminals (such as River Road, Belle Vue, Cabanas, Mwembe Tayari, Changamwe, and town bus parks), select "+ Custom pick-up point..." or "+ Custom drop-off point..." on the search screen, seat selector, or passenger details form to specify an exact landmark, petrol station, or stage along the route.',
  },
  {
    id: 'faq-seat-classes',
    question: 'What are the differences between VIP, Business, and Normal seats?',
    answer:
      'VIP seats (V1–V6) sit at the front of the coach with extra legroom, wider recline, and dedicated USB power charging. Business class seats occupy the spacious middle cabin with generous pitch and smooth suspension. Normal class seats occupy the rear cabin at our most affordable fares. All classes include complimentary Wi-Fi and GPS-tracked highway safety monitoring.',
  },
  {
    id: 'faq-seats-together',
    question: 'Can I book two seats together for family or friends?',
    answer:
      'Yes. Dreamline Express keeps adjacent 2-by-2 seat pairs available on upcoming trips whenever possible so couples, families, and colleagues can sit side by side. You can reserve up to 6 seats in a single booking request.',
  },
  {
    id: 'faq-departure-times',
    question: 'Why are some departure times not visible for today?',
    answer:
      'Our schedule updates in real time according to East Africa Time (EAT). Once a coach departure time has passed for the current day, it is automatically removed from today’s search results so you only see active, bookable trips. Select tomorrow or a future date to view all scheduled morning, afternoon, and night coaches.',
  },
  {
    id: 'faq-luggage',
    question: 'What luggage allowance is included with my bus ticket?',
    answer:
      'Each passenger ticket includes standard hand luggage plus one medium suitcase at no extra charge. If you are carrying extra suitcases, heavy bags, or a parcel/cargo box, select the relevant option under Luggage Allowance before submitting your booking request so our crew can reserve adequate boot space.',
  },
  {
    id: 'faq-ticket-print',
    question: 'How do I retrieve or print my Dreamline Express e-ticket?',
    answer:
      'Open the Print Ticket tab in the navigation menu and enter your booking reference (for example, DL-482910). Your saved e-ticket includes your coach name, departure time, seat number, boarding and drop-off points, and passenger verification details.',
  },
  {
    id: 'faq-routes',
    question: 'Which towns and cross-border routes does Dreamline Express cover?',
    answer:
      'Dreamline Express operates daily highway coaches connecting Nairobi, Mombasa, Kisumu, Eldoret, Nakuru, Malindi, Lamu, Kilifi, Mtwapa, Voi, Mtito Andei, Kitale, Kakamega, Bungoma, Busia, Malaba, Kisii, Homa Bay, Kericho, Narok, Meru, Embu, Thika, Kitui, and cross-border service to Kampala, Uganda.',
  },
];

export function updatePageSeoMeta(params: {
  title: string;
  description: string;
  path?: string;
}): void {
  if (typeof document === 'undefined') return;
  document.title = params.title;

  const setMeta = (selector: string, attr: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', 'content', params.description);
  setMeta('meta[property="og:title"]', 'content', params.title);
  setMeta('meta[property="og:description"]', 'content', params.description);
  setMeta('meta[name="twitter:title"]', 'content', params.title);
  setMeta('meta[name="twitter:description"]', 'content', params.description);

  if (typeof window !== 'undefined') {
    const canonicalUrl = `${window.location.origin}${params.path ?? window.location.pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
  }
}
