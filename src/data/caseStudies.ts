export type CaseStudy = {
  href: string;
  client: string;
  title: string;
  summary: string;
  facts: { label: string; value: string }[];
  image: { src: string; width: number; height: number; alt: string };
  /* Client colour behind the artwork, so the image sits on its own ground. */
  ground: string;
};

/* Newest or strongest first. The first entry is the one featured on other pages. */
export const caseStudies: CaseStudy[] = [
  {
    href: '/case-studies/lb-finance',
    client: 'LB Finance',
    title: 'Rebuilding the LB CIM finance app in Flutter',
    summary:
      'We rebuilt an existing Java Android app in Flutter for Android and iOS, then handed it over to LB Finance’s internal team. LB CIM has now passed 500,000 downloads.',
    facts: [
      { label: 'Our part', value: 'The mobile app' },
      { label: 'Team', value: 'About five people' },
      { label: 'Built with', value: 'Flutter and Firebase' },
    ],
    image: {
      src: '/assets/case-studies/lb-cim-app.webp',
      width: 600,
      height: 450,
      alt: 'LB CIM app screens: the account balance in Sinhala, Tamil and English, the accounts menu, and the list of payments the app supports',
    },
    ground: '#5f0a2e',
  },
];
