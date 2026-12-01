/**
 * All site content lives in this file. Components only render it.
 *
 * Source of truth: Ilyas's CV (private/Ilyas_Taghiyev_UC_Activities-4.pdf).
 * Rules for editing:
 * - Every fact, number, title and role must appear in the CV. Nothing else.
 * - Typography: curly quotes “ ” ’, en dash – for ranges, and a
 *   non-breaking space ( ) between a number and its unit.
 * - A missing detail section is simply not shown.
 */

export type LinkKind = 'website' | 'press' | 'paper';

export interface ExternalLink {
  label: string;
  href: string;
  kind: LinkKind;
}

export interface Fact {
  /** The number or short value, set in mono (e.g. "450"). */
  value: string;
  /** What the value counts (e.g. "children"). */
  label: string;
}

export type Category = 'education' | 'health' | 'technology' | 'community' | 'environment';

/**
 * Broad fields, in page order. The Projects section is divided into one
 * block per field. Colours are tokens in global.css (--cat-*).
 */
export const categories: Record<Category, { label: string; blurb: string }> = {
  education: { label: 'Education', blurb: 'Programs that teach children new skills.' },
  health: { label: 'Health', blurb: 'Screening, care and safer work.' },
  technology: { label: 'Technology', blurb: 'Software and systems I built.' },
  community: { label: 'Community', blurb: 'Helping people communicate, take part and keep their culture.' },
  environment: { label: 'Environment', blurb: 'Farming and wildlife.' },
};

export interface Project {
  slug: string;
  title: string;
  category: Category;
  /** One strong sentence: what it is. */
  summary: string;
  /** Who the project is for; shown as “For” on the project page. */
  audience?: string;
  /** Short line under the title, e.g. the kind of project and its status. */
  subtitle?: string;
  /** School grades during which Ilyas worked on it, as in the CV (no years). */
  grades?: string;
  /** Time commitment, as in the CV (awards have none). */
  time?: string;
  role: string;
  /** 2–3 key facts, exactly as in the CV. Non-number facts where the CV has no numbers. */
  facts: Fact[];
  /** A recognition line, or one with a link to watch/read it (e.g. a TV appearance). */
  recognition?: (string | { text: string; href: string; cta: string })[];
  links: ExternalLink[];
  /** Project page story. Text only restates the CV. */
  detail: {
    built?: string;
    builtTitle?: string;
    measured?: string;
    measuredTitle?: string;
    /** Further sections on the project page, in order. */
    more?: { title: string; text: string }[];
  };
}

const nb = ' ';

export const site = {
  name: 'Ilyas Taghiyev',
  title: 'Ilyas Taghiyev — Finding the child the average hides',
  description:
    'Ilyas Taghiyev, a student at the Lyceum named after Academician Zarifa Aliyeva in Baku, builds learning projects for children and young people and uses statistics to find out what works for each of them.',
  meta: ['Baku, Azerbaijan', 'Class of 2027'],
  /** What Ilyas wants to study. */
  study: 'Statistics & Data Science',
  /** Why (his own words, merged from the former About section). */
  studyWhy: 'to measure what actually works, and for whom.',
  /** Official name. Use exactly this spelling everywhere. */
  school: 'Lyceum named after Academician Zarifa Aliyeva',
  /** One sentence about who Ilyas is (his own words from the About text). */
  intro: 'Most of what I build is for children and young people.',
  tagline: 'Finding the child the average hides.',
  lead: 'I build learning projects for children and young people, and I use statistics to find out what works for each of them.',
  email: 'ilyastagiyev1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ilyas-taghiyev-166301412',
  year: 2026,
};

export interface Score {
  test: string;
  /** Main score, exactly as supplied by Ilyas. Never recalculated. */
  value: string;
  date: string;
  /** ISO year-month for <time datetime>. */
  datetime: string;
  parts: { label: string; value: string }[];
  note?: string;
}

/** Exam scores, supplied by Ilyas (2026-11-24). Never change, round or recalculate. */
export const scores: Score[] = [
  {
    test: 'SAT',
    value: '1550',
    date: 'March 2026',
    datetime: '2026-03',
    parts: [
      { label: 'Evidence-Based Reading & Writing', value: '750' },
      { label: 'Math', value: '800' },
    ],
  },
  {
    test: 'ACT',
    value: '34',
    date: 'June 2026',
    datetime: '2026-06',
    parts: [
      { label: 'English', value: '35' },
      { label: 'Reading', value: '32' },
      { label: 'Math', value: '36' },
      { label: 'Science', value: '36' },
    ],
    note: 'Composite: enhanced ACT average of English, Reading and Math. Science is reported separately.',
  },
  {
    test: 'IELTS Academic',
    value: '8.5',
    date: 'July 2026',
    datetime: '2026-07',
    parts: [
      { label: 'Listening', value: '9.0' },
      { label: 'Reading', value: '9.0' },
      { label: 'Writing', value: '7.5' },
      { label: 'Speaking', value: '7.5' },
    ],
  },
];

export const nav = [
  { href: '#projects', label: 'Projects' },
  { href: '#research', label: 'Research' },
  { href: '#recognition', label: 'Recognition' },
  { href: '#academics', label: 'Academics' },
  { href: '#contact', label: 'Contact' },
];

/** Medeniyyet TV appearance (MathRoutes). A dub.sh short link, kept as-is for click tracking. */
const medeniyyetTv = 'https://dub.sh/VVwntkP';

const press = {
  kumihoAzertac: {
    label: 'AZERTAC',
    href: 'https://azertag.az/en/xeber/azerbaijani_school_students_present_kumiho_hunters_cybersecurity_project_at_south_korean_embassy-4471836',
    kind: 'press',
  },
  kumihoGazette: {
    label: 'Uzbekistan News Gazette',
    href: 'https://uzbekistannewsgazette.com/azerbaijani-students-showcase-kumiho-hunters-cybersecurity-project-at-south-korean-embassy/',
    kind: 'press',
  },
  rehandAzertac: {
    label: 'AZERTAC',
    href: 'https://azertag.az/en/xeber/azerbaijani_school_students_develop_smart_glove_to_support_traditional_carpet_weavers-4468590',
    kind: 'press',
  },
  soleshiftAmu: {
    label: 'Azerbaijan Medical University',
    href: 'https://amu.edu.az/news/6266/atu-dan-elmi-destek-mekteblilerden-innovativ-layihe-soleshift-kids',
    kind: 'press',
  },
} satisfies Record<string, ExternalLink>;

/**
 * Every project in the CV, each with its own page, grouped by field in the
 * order of `categories` (2026-11-29); within a field, strongest first.
 * Exception: The Twelfth Player is not in the CV; Ilyas supplied its text
 * directly (2026-12-01). It is in development, so it has no results.
 * The research paper has its own section.
 * Old URLs of projects no longer in the CV redirect to /#projects
 * (astro.config.mjs). Nothing from recommendation letters appears here.
 */
export const projects: Project[] = [
  {
    slug: 'mathroutes',
    title: 'MathRoutes',
    category: 'education',
    summary: 'A free, hands-on math program for children with ADHD, aged 5–9.',
    audience: `Children aged 5–9 with${nb}ADHD`,
    grades: 'Grades 10–11',
    time: `6${nb}hr/wk · 32${nb}wk/yr`,
    role: 'Founder',
    facts: [
      { value: '2K+', label: 'children reached by our team' },
      { value: '20', label: 'teen mentors trained' },
      { value: `3×${nb}a${nb}week`, label: 'sessions' },
    ],
    recognition: [
      { text: 'Selected nationally to present MathRoutes on Medeniyyet TV', href: medeniyyetTv, cta: 'Watch on Medeniyyet TV' },
    ],
    links: [
      { label: 'mathroutes.vercel.app', href: 'https://mathroutes.vercel.app', kind: 'website' },
      { label: 'Watch on Medeniyyet TV', href: medeniyyetTv, kind: 'press' },
    ],
    detail: {
      built:
        'A free math program for children with ADHD, ages 5–9. Children explore math through drawing, cutting and building. They create sequences with their own rules and challenge classmates to figure them out, practicing mathematical reasoning through play. I drew on Math-U-See and Beast Academy to create the hands-on tasks.',
      measuredTitle: 'What changed',
      measured:
        'I revised the task cards based on children’s responses. I trained 20 teen mentors to run sessions three times a week, and our team reached 2K+ children.',
    },
  },
  {
    slug: 'kumiho-hunters',
    title: 'Kumiho Hunters',
    category: 'education',
    summary: 'Online-safety lessons that teach primary-school children to spot scams and ask an adult before clicking.',
    audience: 'Primary-school children',
    grades: 'Grades 10–11',
    time: `5${nb}hr/wk · 21${nb}wk/yr`,
    role: 'Chief Analytics Officer',
    facts: [
      { value: '450', label: 'children' },
      { value: '18', label: 'schools' },
      { value: '21', label: 'weeks' },
    ],
    recognition: ['Selected by the South Korean Embassy for its event'],
    links: [
      { label: 'kumihohunters.site', href: 'https://kumihohunters.site', kind: 'website' },
      press.kumihoAzertac,
      press.kumihoGazette,
    ],
    detail: {
      builtTitle: 'What we built',
      built:
        'A student-led cybersecurity education program. Over 21 weeks it teaches primary-school children to recognize online scams, protect their passwords and personal data, and ask an adult for help before clicking. It reached 450 children in 18 schools.',
      measuredTitle: 'What I measured',
      measured:
        'I analyzed the pre- and post-test scores. Using Hake’s normalized gain, I assessed progress relative to the improvement that was still possible, and identified the classes that needed a new approach.',
    },
  },
  {
    slug: 'youth-collective',
    title: 'The Youth Collective',
    category: 'education',
    summary: 'Data-literacy and AI-ethics workshops where children test everyday claims with evidence.',
    audience: 'Children in Azerbaijan',
    grades: 'Grades 9–11',
    time: `3${nb}hr/wk · 30${nb}wk/yr`,
    role: 'Co-founder · Children’s Affairs Ambassador',
    facts: [
      { value: '400+', label: 'children so far' },
      { value: 'Ecology, sports, health', label: 'where the claims come from' },
      { value: 'AI tools', label: 'used critically, not blindly' },
    ],
    links: [{ label: 'youth-collective.com', href: 'https://youth-collective.com', kind: 'website' }],
    detail: {
      builtTitle: 'What I run',
      built:
        'A youth-led initiative in Azerbaijan where children explore ecology, sports and health through workshops and community projects. I lead its work for children: in data-literacy and AI-ethics workshops, children collect observations, test popular claims with examples from ecology, sports and health, and learn to use AI tools critically, not blindly.',
    },
  },
  {
    slug: 'click',
    title: 'CLICK: Children Rewrite the Instructions',
    category: 'education',
    summary:
      'Regular sessions that give Azerbaijani children at a school in Moldova practical skills in AI, programming and digital literacy.',
    audience: 'Azerbaijani children at a school in Moldova',
    grades: 'Grade 11',
    time: `3${nb}hr/wk · 12${nb}wk/yr`,
    role: 'Mentor',
    facts: [
      { value: 'AI literacy', label: 'how AI tools work and where they make mistakes' },
      { value: 'Programming basics', label: 'first coding exercises, step by step' },
      { value: 'Online safety & data literacy', label: 'protecting accounts, reading simple charts, checking numbers' },
    ],
    links: [{ label: 'click-alpha-five.vercel.app', href: 'https://click-alpha-five.vercel.app', kind: 'website' }],
    detail: {
      builtTitle: 'What I teach',
      built:
        'CLICK is an educational program at a school for Azerbaijani children in Moldova, where student mentors run regular sessions in financial literacy, digital literacy, AI and programming. As a mentor, I teach AI literacy, programming basics, online safety and data literacy. I explain how AI tools work and where they make mistakes, guide first coding exercises step by step, show students how to protect their accounts, and teach them to read simple charts and check numbers.',
    },
  },
  {
    slug: 'soleshift-kids',
    title: 'SoleShift Kids',
    category: 'health',
    summary: 'Foot screening and follow-up care for rural schoolchildren, supervised by an orthopedic surgeon.',
    audience: 'Rural schoolchildren',
    grades: 'Grades 9–11',
    time: `9${nb}hr/wk · 24${nb}wk/yr`,
    role: 'Co-founder · workshop lead',
    facts: [
      { value: '473', label: 'children screened' },
      { value: '276', label: 'specialist reviews arranged' },
      { value: '173', label: 'free insoles' },
    ],
    recognition: ['Featured by Azerbaijan Medical University'],
    links: [{ label: 'sole-shift.com', href: 'https://sole-shift.com', kind: 'website' }, press.soleshiftAmu],
    detail: {
      builtTitle: 'What we built',
      built:
        'A free program that brings foot screening and follow-up care to rural schoolchildren. Supervised by an orthopedic surgeon from Azerbaijan Medical University, the team uses a low-cost foot-pressure sensor and arranges specialist reviews and free insoles. I led 20 workshops to prepare children for the screening, connecting health education with access to care.',
      measuredTitle: 'Results',
      measured:
        'I helped screen 473 children in 8 schools. Our team arranged 276 specialist reviews and provided 173 free insoles.',
    },
  },
  {
    slug: 'rehand-loom',
    title: 'ReHand Loom',
    category: 'health',
    summary: 'A sensor glove that reads finger and wrist movement and pressure to study carpet weavers’ strain.',
    audience: 'Carpet weavers',
    grades: 'Grades 10–11',
    time: `10${nb}hr/wk · 25${nb}wk/yr`,
    role: 'Co-founder · data and user training lead',
    facts: [
      { value: '378', label: 'weavers trained' },
      { value: '6', label: 'prototypes' },
      { value: '5', label: 'regions' },
    ],
    recognition: ['Showcased at the National Carpet Museum', 'Letter of Appreciation from the Ministry of Culture of Azerbaijan'],
    links: [{ label: 'rehand-loom.vercel.app', href: 'https://rehand-loom.vercel.app', kind: 'website' }, press.rehandAzertac],
    detail: {
      builtTitle: 'What we built',
      built:
        'A sensor glove that reads finger and wrist movement and pressure, to study weavers’ strain. As data and user training lead, I turned the glove’s raw finger, wrist and pressure signals into clear records showing where each weaver’s hand was under strain.',
      measuredTitle: 'Training and results',
      measured:
        'I taught weavers across 5 regions how to put on and use the device, so their weaving sessions produced reliable data. We refined 6 prototypes with weavers’ feedback and trained 378 weavers across 5 regions, and presented the glove at the National Carpet Museum.',
    },
  },
  {
    slug: 'athena-band',
    title: 'Athena Band',
    category: 'technology',
    summary: 'Software and a dashboard that turn a screen-free band’s readings into data athletes can review.',
    audience: 'Athletes',
    grades: 'Grades 10–11',
    time: `5${nb}hr/wk · 16${nb}wk/yr`,
    role: 'Software developer',
    facts: [
      { value: 'Movement & heart rate', label: 'readings turned into data athletes can review' },
      { value: 'Sabah FC', label: 'core functions tested with club personnel' },
    ],
    links: [{ label: 'athenaband.com', href: 'https://athenaband.com', kind: 'website' }],
    detail: {
      built:
        'Software and a dashboard that turn a screen-free band’s movement and heart-rate readings into data athletes can review.',
      measuredTitle: 'How we tested it',
      measured:
        'I tested the prototype on people, taught them to use it, and assessed its core functions with Sabah FC personnel.',
    },
  },
  {
    slug: 'loomlock',
    title: 'LoomLock',
    category: 'technology',
    summary: 'A kinship-aware security system that turns family roles into website permissions for family carpet businesses.',
    audience: 'Artisan families with carpet businesses',
    grades: 'Grades 10–11',
    time: `7${nb}hr/wk · 8${nb}wk/yr`,
    role: 'Co-founder · security system developer · training lead',
    facts: [
      { value: '100', label: 'families now use LoomLock to protect their carpet businesses' },
      { value: '3', label: 'regions with hands-on security training' },
      { value: 'Family roles', label: 'become permissions: teens manage online sales, adults control payments' },
    ],
    links: [{ label: 'loom-lock-project.vercel.app', href: 'https://loom-lock-project.vercel.app', kind: 'website' }],
    detail: {
      builtTitle: 'What I built',
      built:
        'I co-founded LoomLock and built its kinship-aware security system, which turns family roles into website permissions: teens manage online sales while adults control payments.',
      measuredTitle: 'Training and use',
      measured:
        'I led hands-on digital security training for artisan families across 3 regions, and 100 families now use LoomLock to protect their carpet businesses.',
    },
  },
  {
    slug: 'the-twelfth-player',
    title: 'The Twelfth Player',
    subtitle: 'Sports Psychology Study · In development',
    category: 'technology',
    summary: 'An interactive study of how crowd noise, team reputation and match context sway refereeing decisions.',
    role: 'Website and database developer',
    facts: [
      { value: '10', label: 'simulated football incidents each participant judges as referee' },
      { value: 'Goal: 300 participants and 3,000 individual judgments', label: 'a goal, not a result: the study is in development' },
      { value: 'React · Supabase · Vercel', label: 'with animated 2D football simulations' },
    ],
    // TODO: add the website link once the study is live. Do not link to a URL that does not exist yet.
    links: [],
    detail: {
      builtTitle: 'The study',
      built:
        'The Twelfth Player investigates how crowd pressure, team loyalty and psychological biases influence sporting decisions. Participants act as referees and judge 10 simulated football incidents (penalties, fouls and controversial calls). Each participant sees a randomly assigned version of the same incident, with different crowd noise, team reputation or match context, so we can measure how context changes the decision. Responses are anonymous. Findings will be published through an interactive dashboard and a short research report.',
      measuredTitle: 'My role',
      measured:
        'I am building the website and database, including the React interface, the Supabase database that stores every anonymous judgment, and the 2D football animations for the incidents.',
      more: [
        {
          title: 'Team',
          text: 'Research methodology and statistical analysis, website and database development (me), sports scenarios and participant recruitment.',
        },
        { title: 'Tools', text: 'React, Supabase, Vercel, animated 2D football simulations.' },
        { title: 'Goal', text: 'Goal: 300 participants and 3,000 individual judgments.' },
      ],
    },
  },
  {
    slug: 'golos-iz-doma',
    title: 'Golos iz Doma',
    category: 'community',
    summary:
      'Picture cards with QR codes that play a parent’s recorded voice, so toddlers can express basic needs before they learn Russian.',
    audience: 'Toddlers in Russian-language daycares',
    grades: 'Grades 10–11',
    time: `6${nb}hr/wk · 18${nb}wk/yr`,
    role: 'Founder',
    facts: [
      { value: '200+', label: 'toddlers reached' },
      { value: '12', label: 'picture cards for food, sleep and pain' },
      { value: `18${nb}weeks`, label: 'pilot' },
    ],
    links: [],
    detail: {
      built:
        'Golos iz Doma (“Voice from Home”) is a picture-card system bridging language barriers in Russian-language daycares. I designed 12 picture cards for food, sleep and pain. Toddlers point to a card, and its QR code plays a parent’s recorded voice, so they can express themselves before learning Russian.',
      measuredTitle: 'Results',
      measured:
        'Over an 18-week pilot, I tested and refined the cards with teachers and families until the youngest could use them, reaching 200+ toddlers in Russian-language daycares.',
    },
  },
  {
    slug: 'sessiz-sifaris',
    title: 'Sessiz Sifaris',
    category: 'community',
    summary: 'A picture menu that lets Deaf customers and guests with speech barriers order without speaking.',
    audience: 'Deaf customers and guests with speech barriers',
    grades: 'Grades 10–11',
    time: `5${nb}hr/wk · 10${nb}wk/yr`,
    role: 'Co-founder · training lead',
    facts: [
      { value: '300+', label: 'orders logged at two branches' },
      { value: '20', label: 'Burger Factory staff trained' },
    ],
    recognition: ['Recognized by the CMO of McDonald’s Azerbaijan'],
    links: [{ label: 'sessizsifaris.com', href: 'https://sessizsifaris.com', kind: 'website' }],
    detail: {
      builtTitle: 'What we built',
      built:
        'A picture menu that lets Deaf customers and guests with speech barriers order without speaking. I trained 20 Burger Factory staff to support its use.',
      measuredTitle: 'Results',
      measured: 'Staff brought it to a second branch on their own, and the two branches logged 300+ orders.',
    },
  },
  {
    slug: 'azerbaijan-childrens-foundation',
    title: 'Azerbaijan Children’s Foundation',
    category: 'community',
    summary:
      'Digital team work for a national children’s charity: registration forms, announcements and presentations for children’s events.',
    audience: 'Children and families supported by the foundation',
    grades: 'Grade 11',
    time: `4${nb}hr/wk · 12${nb}wk/yr`,
    role: 'Digital team member',
    facts: [
      { value: 'Registration forms', label: 'built for children’s events' },
      { value: 'Announcements & presentations', label: 'prepared for children’s events' },
      { value: 'Online & in person', label: 'guiding participants and managing on-site technology' },
    ],
    links: [{ label: 'azuf.az', href: 'https://azuf.az', kind: 'website' }],
    detail: {
      builtTitle: 'What I do',
      built:
        'A national charity in Azerbaijan supporting children’s wellbeing through recreation for vulnerable families, digital literacy and online safety lessons for primary pupils, and opportunities for schoolchildren to develop creative talents. On its digital team, I connect technical work with community service: building registration forms, creating announcements and preparing presentations for children’s events. I also guide participants and manage on-site technology, supporting families both online and in person.',
    },
  },
  {
    slug: 'juhuri-ai',
    title: 'JUHURI AI',
    category: 'community',
    summary: 'A community project in Baku and Quba preserving Juhuri, the endangered language of the Mountain Jews.',
    audience: 'Children from the Mountain Jewish community',
    grades: 'Grade 11',
    time: `4${nb}hr/wk · 16${nb}wk/yr`,
    role: 'Co-founder · Children’s Language Education Lead',
    facts: [
      { value: 'Game-based lessons', label: 'Juhuri sessions for children from the Mountain Jewish community' },
      { value: 'Family word cards', label: 'cards with words from the children’s own families' },
      { value: '300', label: 'children helped to interview older relatives' },
    ],
    links: [{ label: 'juhuriai.online', href: 'https://juhuriai.online', kind: 'website' }],
    detail: {
      builtTitle: 'What I do',
      built:
        'JUHURI AI: Preserving the Language of the Mountain Jews is a student-led community project in Baku and Quba. Grandchildren record their grandparents, elders correct the words, and AI translates each story into Azerbaijani, Russian and English. As co-founder and Children’s Language Education Lead, I design game-based Juhuri lessons and run sessions for children from the Mountain Jewish community.',
      measuredTitle: 'Learning from family',
      measured:
        'I create cards with family words and help 300 children interview older relatives, so each child learns the language and also collects it, story by story, from their own family.',
    },
  },
  {
    slug: 'ministry-of-unreachable-things',
    title: 'The Ministry of Unreachable Things',
    category: 'community',
    summary:
      'A child-led design project where preschoolers point out what they cannot reach, see or use, and older students turn their ideas into low-cost prototypes.',
    audience: 'Preschoolers at Liderland preschool',
    grades: 'Grade 11',
    time: `4${nb}hr/wk · 12${nb}wk/yr`,
    role: 'Co-founder · Preschool Engagement Lead',
    facts: [
      { value: 'Preschoolers as design experts', label: 'the world is built by tall people' },
      { value: 'Toy shelves, door handles, sinks', label: 'what children point out they cannot reach or use' },
      { value: 'Picture voting cards', label: 'so children who cannot read yet judge designs by pointing' },
    ],
    links: [{ label: 'unreachable-things.site', href: 'https://unreachable-things.site', kind: 'website' }],
    detail: {
      builtTitle: 'What I do',
      built:
        'A child-led design project with Liderland preschool. The world is built by tall people, so preschoolers act as the design experts, pointing out what they cannot reach, see or use, while older students turn their ideas into low-cost prototypes. As co-founder and Preschool Engagement Lead, I run hands-on workshops where preschoolers point out what they cannot reach or use: toy shelves set too high, door handles, sinks they need lifting to use. They draw inventions to fix them, and I designed picture voting cards so children who cannot read yet can judge our designs by pointing.',
    },
  },
  {
    slug: 'smart-fertilizer',
    title: 'Smart Fertilizer',
    category: 'environment',
    summary: 'An autonomous smart fertilizer that dispenses only when the soil needs it, so farmers waste less fertilizer.',
    audience: 'Farmers',
    grades: 'Grades 9–10',
    time: `4${nb}hr/wk · 10${nb}wk/yr`,
    role: 'Data pipeline · T.R.E.E Group',
    facts: [
      { value: 'Data pipeline', label: 'reads soil moisture from ESP32 sensors, logs each reading, triggers dispensing' },
      { value: 'Solar & piezoelectric', label: 'energy stored in supercapacitors, little need for external power' },
    ],
    links: [{ label: 'treegroupco.com', href: 'https://treegroupco.com', kind: 'website' }],
    detail: {
      builtTitle: 'What I built',
      built:
        'I built the data pipeline for our autonomous smart fertilizer: it reads soil moisture from sensors on an ESP32 microcontroller, logs each reading and triggers dispensing only when the soil needs it, so farmers waste less fertilizer. The system runs on solar and piezoelectric energy stored in supercapacitors, with little need for external power.',
    },
  },
  {
    slug: 'bird-migration-pirallahi',
    title: 'Bird Migration Study on Pirallahi Island',
    category: 'environment',
    summary: 'A season observing bird migration routes on Pirallahi Island in the Caspian Sea, documented in photo reports.',
    grades: 'Grade 9',
    time: `6${nb}hr/wk · 10${nb}wk/yr`,
    role: 'Observer and photographer',
    facts: [
      { value: 'Summer 2024', label: 'a season of observation on Pirallahi Island' },
      { value: 'Published by ANAS', label: 'the Azerbaijan National Academy of Sciences' },
    ],
    recognition: ['Photo reports published by the Azerbaijan National Academy of Sciences (ANAS)'],
    links: [],
    detail: {
      builtTitle: 'What I did',
      built:
        'In summer 2024, I studied bird migration routes on Pirallahi Island in the Caspian Sea, observing the birds over the season and documenting what I saw through photographs. I organized these observations into photo reports, and the Azerbaijan National Academy of Sciences (ANAS) published them.',
    },
  },
];

export const research = {
  kicker: 'Preprint · November 2026',
  title:
    'When Diversification Fails: Decomposing Portfolio Risk-Forecast Errors into Asset-Volatility and Correlation Surprises, 1997–2026',
  authors: ['Ilyas Taghiyev', 'Nijat Shikhaliyev', 'Mikayil Ahmadbayli', 'Murad Ismayilov'],
  summary:
    'When a portfolio risk forecast misses, is it because assets became more volatile than expected, or because their correlations changed? We tested 3 risk models on 11 portfolios from 1997 to 2026 and split the error of every 20-day risk forecast with an exact Shapley decomposition.',
  myPart:
    'As co-author, I prepared the 1997–2026 data and set up every test so that each forecast used only information available on its date.',
  keyResult: {
    low: 77,
    high: 95,
    value: '77–95%',
    label: 'of squared forecast error came from asset-risk surprises',
    /** It is a range, not one number: it varies by portfolio and model. */
    rangeNote: 'The share varies by portfolio and model: it is a range across the 11 portfolios and 3 risk models, not a single number.',
  },
  link: { label: 'Read the preprint on Zenodo', href: 'https://zenodo.org/records/24425599' },
};

/**
 * Academic honors (Academics section). Only academic awards that are in the CV.
 */
export const academicHonors = [
  {
    title: 'John Locke Institute Global Essay Prize: Commended',
    meta: 'Science & Technology essay · Grade 10 · International',
    note: 'An essay arguing that politeness toward AI matters because it rehearses habits we carry into human relationships.',
  },
];

/**
 * Recognition of projects (Recognition section). Honors and selections, then
 * public media coverage. No dates (not a timeline), no logos, and nothing
 * from recommendation letters. Each item names the project it belongs to.
 */
export const honors: { title: string; project: string }[] = [
  { title: 'Selected nationally to present MathRoutes on Medeniyyet TV', project: 'mathroutes' },
  { title: 'Selected by the South Korean Embassy for its event', project: 'kumiho-hunters' },
  { title: 'Showcased at the National Carpet Museum', project: 'rehand-loom' },
  { title: 'Letter of Appreciation from the Ministry of Culture of Azerbaijan', project: 'rehand-loom' },
  { title: 'Recognized by the CMO of McDonald’s Azerbaijan', project: 'sessiz-sifaris' },
];

/** Public media coverage with a link. */
export const media: { outlet: string; text: string; href: string; project: string; action?: 'Read' | 'Watch' }[] = [
  { outlet: 'Medeniyyet TV', text: 'MathRoutes TV presentation', href: medeniyyetTv, project: 'mathroutes', action: 'Watch' },
  { outlet: 'AZERTAC', text: 'Kumiho Hunters at the South Korean Embassy', href: press.kumihoAzertac.href, project: 'kumiho-hunters' },
  { outlet: 'Uzbekistan News Gazette', text: 'Kumiho Hunters at the South Korean Embassy', href: press.kumihoGazette.href, project: 'kumiho-hunters' },
  { outlet: 'AZERTAC', text: 'ReHand Loom smart glove', href: press.rehandAzertac.href, project: 'rehand-loom' },
  { outlet: 'Azerbaijan Medical University', text: 'SoleShift Kids', href: press.soleshiftAmu.href, project: 'soleshift-kids' },
];
