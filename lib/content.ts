// All the words, photos and links on the page live here, so copy changes never touch layout code.
import { EMAILS, SOCIAL_LINKS } from './consts';

// The menu's last entry, "Get in touch", is the button that stands beside these links
// (Header.tsx), so it is not listed here a second time.
export const navItems = [
  { label: 'Our Pack', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Our Projects', href: '#projects' },
  { label: 'Our Clients', href: '#clients' },
];

// credits: who each service was done for, in the order the client gave. A name may stand without
// a year until she sends one, and may or may not also be a card in the projects carousel below.
export type Credit = { name: string; year?: string };

export const services: { title: string; description: string; credits: Credit[] }[] = [
  {
    title: 'Event Production & Management',
    description: 'It all begins with an idea. We can help you build it and bring it to life.',
    credits: [
      { name: 'Avicii in Beirut', year: '2016' },
      { name: 'Elton John in Beirut', year: '2017' },
      { name: 'Guns N Roses in Beirut', year: '2013' },
      { name: 'Byblos International Festival', year: '2013–2017' },
      { name: 'Beauty & The Beast', year: '2015' },
      { name: 'Sound of Music', year: '2015' },
      { name: 'Marvels of Saudi (Sydney and Tokyo)', year: '2024–2025' },
      { name: 'Jim Beam Festival', year: '2014–2016' },
      { name: 'Al Ain Aerobatic Show', year: '2013' },
      { name: 'Blue in Marrakech', year: '2018' },
    ],
  },
  {
    title: 'Tour Management',
    description: 'Any artist needs the right team on the road to spread the show consistently across territories.',
    credits: [
      { name: "Mashrou' Leila", year: '2014–2015' },
      { name: 'Zaz', year: '2022' },
      { name: 'Zeyne', year: '2026' },
      { name: 'Bayou', year: '2025' },
    ],
  },
  {
    title: 'Talent Management',
    description: 'Your talent needs to be nurtured and protected. We can step in for that.',
    credits: [
      { name: 'Klo', year: '2026' },
      { name: 'Le Josh', year: '2026' },
      { name: 'Esports World Cup & Esports Nations Cup', year: '2024–2027' },
      { name: 'Amira Adeeb', year: '2024–2026' },
      { name: 'Raneem Haitham', year: '2025' },
    ],
  },
  {
    title: 'Media',
    description: 'Unique experiences are meant to be immortalized. Our lens can capture those memories for you.',
    credits: [
      { name: 'Harfan Harfan' },
      { name: 'Stavroz' },
      { name: 'Zeyne' },
      { name: 'Black Lilys' },
      { name: 'Peachpuff Agency' },
      { name: 'Zuhair Murad at PFW' },
    ],
  },
];

// A project needs only a name and a role. Everything else is optional and the page adapts:
//  - year: left out until the client sends it; the card and the overlay then show none.
//  - image/width/height: the original, uncropped photo, shown in full in the project overlay.
//    Until a project has one it is listed as a plain card with no overlay.
//  - focus: which part of the photo to keep when the card crops it (CSS object-position).
//  - description: shown in the overlay when present. Nothing is rendered for it when absent.
//  - gallery: extra photos, shown under the main one in the overlay.
export type ProjectImage = { src: string; width: number; height: number; alt?: string };

export type Project = {
  name: string;
  year?: string;
  role: string;
  image?: string;
  width?: number;
  height?: number;
  focus?: string;
  description?: string;
  gallery?: ProjectImage[];
};

export const projects: Project[] = [
  // Photos supplied by the client (shared Drive folder), stored in /media/drive.
  {
    name: 'Klo',
    year: '2026',
    role: 'Talent Management',
    image: '/media/drive/klo.jpg',
    width: 500,
    height: 500,
    focus: 'center',
  },
  {
    // Sent by email, 18 December 2026.
    name: 'Le Josh',
    year: '2026',
    role: 'Talent Management',
    image: '/media/drive/le-josh.jpg',
    width: 1280,
    height: 673,
    focus: '45% center',
  },
  {
    name: 'Amira Adeeb',
    year: '2024–2026',
    role: 'Talent Management',
    image: '/media/drive/amira-adeeb.webp',
    width: 1100,
    height: 1956,
    focus: 'center 30%',
  },
  {
    name: 'Blue in Marrakech',
    year: '2018',
    role: 'Event Production & Management',
    image: '/media/drive/blue-image1.jpg',
    width: 450,
    height: 450,
    focus: 'center',
  },
  {
    name: 'Zeyne',
    year: '2026',
    role: 'Tour Management',
    image: '/media/drive/zeyne-by-stormlit-14.jpg',
    width: 4000,
    height: 2667,
    focus: 'center',
  },
  {
    name: 'Sound of Music',
    year: '2015',
    role: 'Event Production & Management',
    image: '/media/drive/img-2082.jpg',
    width: 2200,
    height: 2200,
    focus: '42% center',
  },
  {
    name: 'Esports World Cup & Esports Nations Cup',
    year: '2024–2027',
    role: 'Talent & Player Management',
    image: '/media/drive/ewc-2025-1.jpg',
    width: 1140,
    height: 641,
    focus: '65% center',
  },
  {
    name: 'Marvels of Saudi (Sydney and Tokyo)',
    year: '2024–2025',
    role: 'Event Production & Management',
    image: '/media/drive/marvels-of-saudi-orchestra.jpg',
    width: 1500,
    height: 999,
    focus: 'center',
  },
  {
    name: 'Alt-J',
    year: '2015',
    role: 'Live Photography',
    image: '/media/drive/img-4797-alt-j.jpg',
    width: 1500,
    height: 2250,
    focus: 'center 62%',
  },
  {
    name: 'Guns N Roses in Beirut',
    year: '2013',
    role: 'Event Production & Management',
    image: '/media/drive/guns-n-roses.jpg',
    width: 612,
    height: 612,
    focus: '40% center',
  },
  {
    name: 'Zaz',
    year: '2022',
    role: 'Tour Management',
    image: '/media/drive/img-4794-zaz.jpg',
    width: 1280,
    height: 1920,
    focus: 'center 45%',
  },
  {
    name: "Mashrou' Leila",
    year: '2014–2015',
    role: 'Tour Management',
    image: '/media/drive/leila-6.jpg',
    width: 3264,
    height: 2448,
    focus: '62% center',
    gallery: [
      { src: '/media/drive/mashrou-leila-21.jpg', width: 2448, height: 2448 },
      { src: '/media/drive/img-2904-mashrou-leila-dubai.jpg', width: 2936, height: 1566 },
    ],
  },
  {
    name: 'Two Door Cinema Club',
    year: '2019',
    role: 'Live Photography',
    image: '/media/drive/img-4795-two-door-cinema-club.jpg',
    width: 1500,
    height: 2250,
    focus: 'center 58%',
  },
  {
    name: 'Jim Beam Festival',
    year: '2014–2016',
    role: 'Event Production & Management',
    image: '/media/drive/jim-beam.png',
    width: 1448,
    height: 1086,
    focus: 'center',
  },
  {
    name: 'Byblos International Festival',
    year: '2013–2017',
    role: 'Production & Management',
    image: '/media/drive/photo-3-2-byblos-festival.jpg',
    width: 2048,
    height: 1536,
    focus: 'center',
    gallery: [
      { src: '/media/drive/img-6881-byblos-festival.jpg', width: 4000, height: 1743 },
    ],
  },
  {
    name: 'Al Ain Aerobatic Show',
    year: '2013',
    role: 'Event Production & Management',
    image: '/media/drive/photo-3-8-al-ain-aerobatic-show.jpg',
    width: 2048,
    height: 1536,
    focus: '42% center',
  },
  {
    name: 'Beauty & The Beast',
    year: '2015',
    role: 'Event Production & Management',
    image: '/media/drive/beauty-and-the-beast.png',
    width: 1780,
    height: 884,
    focus: 'center',
  },
];

// The earliest year among the projects that have one.
export const firstYear = Math.min(...projects.flatMap(({ year }) => (year ? [parseInt(year, 10)] : [])));

export const gallery = [
  {
    src: '/media/blackhowl/alt-j-stage.jpg',
    alt: 'Wide view of a band on a lit stage from the back of the crowd',
    className: 'aspect-[16/10] lg:col-span-2',
  },
  {
    src: '/media/blackhowl/img-4796.jpg',
    alt: 'Performer in body paint spinning a lit hoop on a dark stage',
    className: 'aspect-[3/4] sm:aspect-auto sm:row-span-2 sm:min-h-[20rem]',
  },
  {
    src: '/media/blackhowl/img-2904.jpg',
    alt: 'Festival stage glowing red with the artist on side screens',
    className: 'aspect-[16/10]',
  },
  {
    src: '/media/blackhowl/crew-night-gathering-no-logo.jpg',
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
// url: the person's own page. The name becomes a link when it is filled in.
// links: names inside the attribution that link out, each to its own page. Spell a name here
// exactly as it stands in the attribution.
export type Testimonial = {
  name: string;
  attribution: string;
  quote: string;
  url?: string;
  links?: Record<string, string>;
};

export const testimonials: Testimonial[] = [
  {
    name: 'Hala Keyrouz',
    attribution: 'CEO, Harfan Harfan',
    links: { 'Harfan Harfan': 'https://harfanharfan.com/' },
    quote:
      "Black Howl exceeded every expectation filming the first episodes of Lyrics Explained. From the first conversation, they didn't just agree to the shoot, they proactively called us to make it happen, and that energy carried through the entire production. You could feel the passion in every decision. The art direction alone set them apart: every set felt intentional, distinct, and true to the artist's world (where we could!). And they pulled it off under a timeline that honestly shouldn't have worked, squeezing two full shoots into a half a night, each one visually its own, with none of the rush showing in the final product. That kind of range and consistency under pressure isn't easy to find. It wasn't just these 2 episodes either. the same level of care showed up across every other video we worked on with them.",
  },
  {
    name: 'Jason Fearnley',
    attribution: 'SM for Charli XCX, Alt-J, Two Door Cinema Club, Jamiroquai...',
    links: {
      'Charli XCX': 'https://www.charlixcx.com/',
      'Alt-J': 'https://altjband.com/',
      'Two Door Cinema Club': 'https://twodoorcinemaclub.com/',
      Jamiroquai: 'https://www.jamiroquai.com/',
    },
    quote:
      'Cynthia-Maria Aramouni from Black Howl has worked with me on a few occasions. At first, as a production assistant for Byblos International Festival, where we met her with alt-J. Her ability to manage a team and making sure our work and stay were comfortable, allowed us to take her without hesitation on the last leg of alt-J’s tour in late 2015. She joined us to learn more about sound and how a touring crew works, and demonstrated the ability to work well within a team, helping wherever she could and trying to learn as much as possible. She also joined my Two Door Cinema Club at Rock en Seine, assisting anyone that needed extra hands. I highly recommend her on a touring crew, as she’s always willing to work the extra mile.',
  },
  {
    name: 'Noëlle Baz',
    attribution: 'Promoter and partner of Buzz Productions for Byblos International Festival',
    links: { 'Byblos International Festival': 'https://www.byblosfestival.com/' },
    quote:
      'Cynthia-Maria Aramouni from Black Howl was already the Assistant Production Manager of Byblos International Festival, with Jean Carl Saliba (Company JK58) when we hired her as Production Assistant since 2015. During the three summer months (June-July-August) her tasks consist in: Handling the distribution of Byblos Festival promo items (flyers, posters) in strategic points of sales, hotels, restaurants, bars,...; Compiling all artists’ technical riders to coordinate with the sound, lights and backline suppliers; Supervising the local production team regarding all technical aspects: stage, backline, site; Taking care of all administrative formalities to welcome the artists at Beirut airport; Supervising the freight transport with the local customs clearance; Organizing all internal transport requirements from the artists invited with our supplier Allo Transport; Accompanying the artists and their teams during their stay in Lebanon.',
  },
  {
    name: 'Klo',
    attribution: 'Artist',
    url: 'https://www.instagram.com/klo_____________/?hl=en',
    quote:
      'It has been such a pleasure building and growing alongside Black Howl. Since teaming up with them, I’ve seen a real evolution in myself as an artist, both creatively and professionally. It’s been a rewarding journey, and I’m excited for everything we continue to build together.',
  },
];

// The contact buttons open an email with its subject filled in and nothing else (the client's
// request): the visitor writes it their own way. The address itself is not printed on the page.
const mailto = (subject: string) =>
  `mailto:${EMAILS.TO}?${[EMAILS.CC && `cc=${EMAILS.CC}`, `subject=${encodeURIComponent(subject)}`]
    .filter(Boolean)
    .join('&')}`;

export const contactEmail = EMAILS.TO;
// Buttons across the page lead to the contact section, where the visitor chooses how to write.
export const contactSectionHref = '#contact';
export const contactHref = mailto('Need a hand');
export const joinHref = mailto('Joining the pack');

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
