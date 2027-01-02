export type Project = {
  name: string;
  summary: string;
  builtWith?: string;
  image: { src: string; alt: string };
  /* Which edge of the picture to keep when the card crops it. */
  position?: string;
  link?: { href: string; label: string };
};

/* Strongest first. The first two fill a row each on the Our work page and the next two are shown larger. */
export const projects: Project[] = [
  {
    name: 'Techxeed',
    summary: 'A UK marketplace for software and AI products. We built the web app and an admin dashboard with data visualisations, and have done most of the company’s outsourced work.',
    image: {
      src: '/assets/projects/techxeed.webp',
      alt: 'Techxeed home page, with a search box for software and AI services and links to popular searches',
    },
    link: { href: 'https://www.techxeed.com/', label: 'Visit techxeed.com' },
  },
  {
    name: 'WorkSuite',
    summary: 'A business platform from Livezen Technologies that keeps sales, stock, accounts, HR, email and point of sale in one system. Our work on it included the data visualisations.',
    image: {
      src: '/assets/projects/worksuite.webp',
      alt: 'WorkSuite home page, showing its business apps and a point of sale screen beside a café worker',
    },
    link: { href: 'https://worksuitecloud.com/', label: 'Visit worksuitecloud.com' },
  },
  {
    name: 'University of Sri Saddhamma',
    summary: 'The website for the Buddhist Institute of Higher Education and Research, with a page for each of its diploma courses.',
    builtWith: 'WordPress',
    image: {
      src: '/assets/projects/sri-saddhamma-website.webp',
      alt: 'Home page of the University of Sri Saddhamma website, with links to its courses and contact page',
    },
    position: 'top',
    link: { href: 'https://biher.org/', label: 'Visit biher.org' },
  },
  {
    name: 'Elite Tapp',
    summary: 'A digital business card. Tap an NFC card or scan a QR code to share your phone number, website and social profiles.',
    builtWith: 'Flutter, Node.js and PostgreSQL',
    image: {
      src: '/assets/projects/elite-tapp.webp',
      alt: 'The Elite Tapp app showing a profile QR code, next to Elite Tapp cards and round NFC tags',
    },
  },
  {
    name: 'SwapHub',
    summary: 'A platform where non-profits in the Baltimore area swap resources they are not using. We worked on the web app with Boolean Labs.',
    builtWith: 'React',
    image: {
      src: '/assets/projects/swaphub.webp',
      alt: 'The SwapHub admin page, listing active and completed swap episodes',
    },
    position: 'top left',
  },
  {
    name: 'My Vaccine',
    summary: 'An app for booking a vaccination at a nearby clinic, with maps and payments. We built it in one month during the pandemic.',
    builtWith: 'Flutter and Flask',
    image: {
      src: '/assets/projects/my-vaccine.webp',
      alt: 'My Vaccine app screens for choosing a clinic, picking a time and paying',
    },
  },
  {
    name: 'Fixy',
    summary: 'A marketplace for finding and booking local services such as plumbers and electricians, with apps for customers and providers.',
    builtWith: 'Flutter, Angular and Spring Boot',
    image: {
      src: '/assets/projects/fixy.webp',
      alt: 'Fixy app screens for signing up, searching and viewing service providers',
    },
  },
  {
    name: 'Immerse',
    summary: 'A meditation app with guided sessions, music and video courses.',
    builtWith: 'Flutter and Firebase',
    image: {
      src: '/assets/projects/immerse.webp',
      alt: 'The Immerse app’s meditation library and a course page',
    },
  },
  {
    name: 'Paperplayer',
    summary: 'A research project. Point your phone at a record sleeve and the app recognises the album.',
    builtWith: 'Flutter and TensorFlow Lite',
    image: {
      src: '/assets/projects/paperplayer.webp',
      alt: 'Paperplayer app screens for photographing a record sleeve and browsing albums',
    },
  },
  {
    name: 'TuneRolf',
    summary: 'A head massager that moves in time with your music. Our founder’s 2018 project, from before Syeta Labs, won third place at two competitions.',
    builtWith: 'Arduino, Flutter and Firebase',
    image: {
      src: '/assets/projects/tunerolf.webp',
      alt: 'TuneRolf poster with its logo, a head wearing headphones under coloured sound bars',
    },
  },
];
