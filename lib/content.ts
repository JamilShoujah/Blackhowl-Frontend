// All the words, photos and links on the page live here, so copy changes never touch layout code.
import { EMAILS, SOCIAL_LINKS } from './consts';

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const services = [
  {
    title: 'Event Production & Management',
    roleMatch: 'Production',
    description: 'It all begins with an idea. We can help you build it and bring it to life.',
    iconImage: '/media/blackhowl/event-management-icon.png',
  },
  {
    title: 'Tour Management',
    roleMatch: 'Tour',
    description: 'Any artist needs the right team on the road to spread the show consistently across territories.',
    iconImage: '/media/blackhowl/tour-management-icon.png',
  },
  {
    title: 'Talent Management',
    roleMatch: 'Talent',
    description: 'Your talent needs to be nurtured and protected. We can step in for that.',
    iconImage: '/media/blackhowl/talent-management-icon.png',
  },
  {
    title: 'Live Photo & Video',
    roleMatch: 'Photo',
    description: 'Unique experiences are meant to be immortalized. Our lens can capture those memories for you.',
    iconImage: '/media/blackhowl/live-photo-video-icon.png',
  },
];

// A project needs only a name, year and role. Everything else is optional and the page adapts:
//  - image/width/height: the original, uncropped photo, shown in full in the project overlay.
//    Until a project has one it is listed as a plain card with no overlay.
//  - focus: which part of the photo to keep when the card crops it (CSS object-position).
//  - description: shown in the overlay when present. Nothing is rendered for it when absent.
//  - gallery: extra photos, shown under the main one in the overlay.
export type ProjectImage = { src: string; width: number; height: number; alt?: string };

export type Project = {
  name: string;
  year: string;
  role: string;
  image?: string;
  width?: number;
  height?: number;
  focus?: string;
  description?: string;
  gallery?: ProjectImage[];
};

export const projects: Project[] = [
  // PLACEHOLDER PHOTOS: every image under /media/placeholder is AI-generated and stands in until
  // the client's real photos arrive. The originals are still in /media/blackhowl. Do not ship
  // these to the live site.
  { name: 'Klo', year: '2026', role: 'Management', image: '/media/placeholder/p00.jpg', width: 1200, height: 1600 },
  { name: 'Amira Adeeb', year: '2024–2026', role: 'Management', image: '/media/placeholder/p01.jpg', width: 1200, height: 1600 },
  { name: 'Blue in Marrakech', year: '2018', role: 'Event Production & Management', image: '/media/placeholder/p02.jpg', width: 1200, height: 1600 },
  { name: 'Zeyne', year: '2026', role: 'Tour Management', image: '/media/placeholder/p03.jpg', width: 1200, height: 1600 },
  {
    name: 'Sound of Music',
    year: '2015',
    role: 'Event Production & Management',
    image: '/media/placeholder/p04.jpg',
    width: 1200,
    height: 1600,
    focus: 'center',
  },
  {
    name: 'Esports World Cup',
    year: '2024-2026',
    role: 'Talent & Player Management',
    image: '/media/placeholder/p05.jpg',
    width: 1200,
    height: 1600,
    focus: 'center',
  },
  { name: 'Esports Nations Cup', year: '2027', role: 'Talent & Player Management' },
  {
    name: 'Marvels of Saudi (Sydney and Tokyo)',
    year: '2024-2025',
    role: 'Event Production & Management',
    image: '/media/placeholder/p06.jpg',
    width: 1200,
    height: 1600,
    focus: 'center',
  },
  {
    name: 'Alt-J',
    year: '2015',
    role: 'Live Photography',
    image: '/media/placeholder/p07.jpg',
    width: 1200,
    height: 1600,
    focus: 'center',
  },
  {
    name: 'Guns N Roses in Beirut',
    year: '2013',
    role: 'Event Production & Management',
    image: '/media/placeholder/p08.jpg',
    width: 1200,
    height: 1600,
    focus: 'center',
  },
  {
    name: 'Zaz',
    year: '2022',
    role: 'Tour Management',
    image: '/media/placeholder/p09.jpg',
    width: 1200,
    height: 1600,
    focus: 'center',
  },
  {
    name: "Mashrou' Leila",
    year: '2014 - 2015',
    role: 'Tour Management',
    image: '/media/placeholder/p10.jpg',
    width: 1200,
    height: 1600,
    focus: 'center',
  },
  {
    name: 'Two Door Cinema Club',
    year: '2019',
    role: 'Live Photography',
    image: '/media/placeholder/p11.jpg',
    width: 1200,
    height: 1600,
    focus: 'center',
  },
  {
    name: 'Jim Beam Festival',
    year: '2014 - 2016',
    role: 'Event Production & Management',
    image: '/media/placeholder/p12.jpg',
    width: 1200,
    height: 1600,
    focus: 'center',
  },
  {
    name: 'Byblos International Festival',
    year: '2013 - 2017',
    role: 'Production & Management',
    image: '/media/placeholder/p13.jpg',
    width: 1200,
    height: 1600,
    focus: 'center',
  },
  {
    name: 'Al Ain Aerobatic Show',
    year: '2013',
    role: 'Event Production & Management',
    image: '/media/placeholder/p14.jpg',
    width: 1200,
    height: 1600,
    focus: 'center',
  },
  {
    name: 'Beauty & The Beast',
    year: '2015',
    role: 'Event Production & Management',
    image: '/media/placeholder/p15.jpg',
    width: 1200,
    height: 1600,
    focus: 'center',
  },
];

export const projectsFor = (roleMatch: string) => projects.filter(({ role }) => role.includes(roleMatch));

export const firstYear = Math.min(...projects.map(({ year }) => parseInt(year, 10)));

export const gallery = [
  {
    src: '/media/placeholder/p18.jpg',
    alt: 'Wide view of a band on a lit stage from the back of the crowd',
    className: 'aspect-[16/10] lg:col-span-2',
  },
  {
    src: '/media/placeholder/p19.jpg',
    alt: 'Performer in body paint spinning a lit hoop on a dark stage',
    className: 'aspect-[3/4] sm:aspect-auto sm:row-span-2 sm:min-h-[20rem]',
  },
  {
    src: '/media/placeholder/p20.jpg',
    alt: 'Festival stage glowing red with the artist on side screens',
    className: 'aspect-[16/10]',
  },
  {
    src: '/media/placeholder/p21.jpg',
    alt: 'Black Howl crew together after a show',
    className: 'aspect-[16/10]',
  },
];

// How a job runs, start to finish. PLACEHOLDER copy, not confirmed by the client: the Process
// section is off the page until it is. Do not publish these lines as they stand.
export const steps = [
  { title: 'Brief', detail: 'Tell us the date, the city and what you have in mind.' },
  { title: 'Plan', detail: 'We build the crew, the schedule and the budget around the show.' },
  { title: 'Show day', detail: 'We run the floor, the artists and the cameras so you can watch it happen.' },
  { title: 'Wrap', detail: 'Load-out, photos, video and a debrief once the last cue has played.' },
];

// Client-provided testimonials, kept word for word. Do not edit, shorten or correct the text:
// the page shows the opening lines and offers the full statement in an overlay.
export type Testimonial = { name: string; attribution: string; quote: string };

export const testimonials: Testimonial[] = [
  {
    name: 'Hala Keyrouz',
    attribution: 'CEO, Harfan Harfan',
    quote:
      "Black Howl exceeded every expectation filming the first episodes of Lyrics Explained. From the first conversation, they didn't just agree to the shoot, they proactively called us to make it happen, and that energy carried through the entire production. You could feel the passion in every decision. The art direction alone set them apart: every set felt intentional, distinct, and true to the artist's world (where we could!). And they pulled it off under a timeline that honestly shouldn't have worked, squeezing two full shoots into a half a night, each one visually its own, with none of the rush showing in the final product. That kind of range and consistency under pressure isn't easy to find. It wasn't just these 2 episodes either. the same level of care showed up across every other video we worked on with them.",
  },
  {
    name: 'Jason Fearnley',
    attribution: 'SM for Charli XCX, Alt-J, Two Door Cinema Club...',
    quote:
      'Cynthia-Maria Aramouni from Black Howl has worked with me on a few occasions. At first, as a production assistant for Byblos International Festival, where we met her with alt-J. Her ability to manage a team and making sure our work and stay were comfortable, allowed us to take her without hesitation on the last leg of alt-J’s tour in late 2015. She joined us to learn more about sound and how a touring crew works, and demonstrated the ability to work well within a team, helping wherever she could and trying to learn as much as possible. She also joined my Two Door Cinema Club at Rock en Seine, assisting anyone that needed extra hands. I highly recommend her on a touring crew, as she’s always willing to work the extra mile.',
  },
  {
    name: 'Noëlle Baz',
    attribution: 'Promoter and partner of Buzz Productions for Byblos International Festival',
    quote:
      'Cynthia-Maria Aramouni from Black Howl was already the Assistant Production Manager of Byblos International Festival, with Jean Carl Saliba (Company JK58) when we hired her as Production Assistant since 2015. During the three summer months (June-July-August) her tasks consist in: Handling the distribution of Byblos Festival promo items (flyers, posters) in strategic points of sales, hotels, restaurants, bars,...; Compiling all artists’ technical riders to coordinate with the sound, lights and backline suppliers; Supervising the local production team regarding all technical aspects: stage, backline, site; Taking care of all administrative formalities to welcome the artists at Beirut airport; Supervising the freight transport with the local customs clearance; Organizing all internal transport requirements from the artists invited with our supplier Allo Transport; Accompanying the artists and their teams during their stay in Lebanon.',
  },
  {
    name: 'Klo',
    attribution: 'Artist',
    quote:
      'It has been such a pleasure building and growing alongside Black Howl. Since teaming up with them, I’ve seen a real evolution in myself as an artist, both creatively and professionally. It’s been a rewarding journey, and I’m excited for everything we continue to build together.',
  },
];

// The contact links open an email already laid out as a brief.
const briefTemplate = ['Date:', 'City:', 'Artist or event:', 'What you need from us:'].join('\n');
const contactQuery = [
  EMAILS.CC && `cc=${EMAILS.CC}`,
  `subject=${encodeURIComponent('Project brief')}`,
  `body=${encodeURIComponent(briefTemplate)}`,
]
  .filter(Boolean)
  .join('&');

export const contactEmail = EMAILS.TO;
// Buttons across the page lead to the contact section, where the visitor chooses how to write.
export const contactSectionHref = '#contact';
// A second way to reach the company (phone or WhatsApp). Empty until the client supplies one;
// the contact section shows it automatically once it is filled in.
export const contactPhone = '';
export const contactHref = `mailto:${EMAILS.TO}?${contactQuery}`;

// Merch. There is no store yet, so the Store section is off the page and out of the navigation.
// Bring it back in app/page.tsx when there is something real to sell.
export const storeItems = [
  {
    name: 'Crew tee',
    detail: 'Aurora moon, wolf and wordmark across the back.',
    image: '/media/store/tee-back.jpg',
    alt: 'Back of a black t-shirt printed with the Black Howl wolf in an aurora moon',
    span: '',
    aspect: 'aspect-[15/16]',
  },
  {
    name: 'Crew tee, front',
    detail: 'Small aurora mark on the chest.',
    image: '/media/store/tee-front.jpg',
    alt: 'Front of a black t-shirt with a small Black Howl mark on the chest',
    span: '',
    aspect: 'aspect-[15/16]',
  },
  {
    name: 'The print',
    detail: 'Close-up of the aurora moon on the tee.',
    image: '/media/store/tee-print.jpg',
    alt: 'Close-up of the printed aurora moon and white wolf on black fabric',
    span: '',
    aspect: 'aspect-[15/16]',
  },
  {
    name: 'Hoodie',
    detail: 'Heavyweight black, small wolf on the chest.',
    image: '/media/store/hoodie.jpg',
    alt: 'Man wearing a black hoodie with a small white wolf on the chest',
    span: 'sm:row-span-2',
    aspect: 'aspect-[3/4] sm:aspect-auto sm:flex-1',
  },
  {
    name: 'The collection',
    detail: 'Hoodie, crewneck, tee and zip jacket.',
    image: '/media/store/collection.jpg',
    alt: 'Four garments hanging on a rail: black hoodie, cream crewneck, black tee and black jacket',
    span: 'sm:col-span-2',
    aspect: 'aspect-[16/10]',
  },
  {
    name: 'Crew jacket',
    detail: 'Wolf and wordmark across the back.',
    image: '/media/store/jacket.jpg',
    alt: 'Back of a black jacket printed with the wolf and the Black Howl wordmark',
    span: '',
    aspect: 'aspect-[4/3]',
  },
  {
    name: 'Cap',
    detail: 'Black six-panel with an embroidered wolf.',
    image: '/media/store/cap.jpg',
    alt: 'Black cap with a white embroidered wolf resting on a rock',
    span: '',
    aspect: 'aspect-[4/3]',
  },
];

export const storeHref = `mailto:${EMAILS.TO}?subject=${encodeURIComponent('Merch')}`;

export const socialLinks = [
  { label: 'Instagram', href: SOCIAL_LINKS.INSTAGRAM },
  { label: 'Facebook', href: SOCIAL_LINKS.FACEBOOK },
  { label: 'TikTok', href: SOCIAL_LINKS.TIKTOK },
  { label: 'YouTube', href: SOCIAL_LINKS.YOUTUBE },
  { label: 'X', href: SOCIAL_LINKS.X },
].filter(({ href }) => href);
