export const RELIGIOUS_AI_URL = 'https://religious-ai.syetalabs.org/';
export const LENDROOTS_URL = 'https://www.lendroots.com';
export const SYETA_SELL_URL = 'https://sell.syetalabs.org';
export const CROWDFUNDING_URL = 'https://fund.syetalabs.org';

export type Product = {
  name: string;
  division: 'Syeta Tech' | 'Syeta Finance';
  status: string;
  body: string;
  href: string;
  external?: boolean;
  logo?: { src: string; width: number; height: number };
  icon: 'chat' | 'ledger' | 'coins' | 'globe';
  tone: 'leaf' | 'sky';
};

export const products: Product[] = [
  {
    name: 'Multi-Religious AI Chatbot',
    division: 'Syeta Tech',
    status: 'Live now',
    body: 'An AI companion that answers questions about the teachings of different faiths, respectfully and side by side.',
    href: RELIGIOUS_AI_URL,
    external: true,
    icon: 'globe',
    tone: 'leaf',
  },
  {
    name: 'Syeta Sell',
    division: 'Syeta Tech',
    status: 'Free for 14 days',
    body: 'A WhatsApp assistant for online shops. It answers customers in Sinhala, Tamil and English, takes the order and hands over to your staff.',
    href: '/whatsapp',
    logo: { src: '/assets/products/syeta-sell-mark.png', width: 256, height: 256 },
    icon: 'chat',
    tone: 'leaf',
  },
  {
    name: 'LendRoots',
    division: 'Syeta Finance',
    status: 'Visit lendroots.com',
    body: 'Loan origination, servicing and collections for finance and microfinance companies, with WhatsApp reminders built in.',
    href: LENDROOTS_URL,
    logo: { src: '/assets/products/lendroots-mark-v2.png', width: 236, height: 256 },
    external: true,
    icon: 'ledger',
    tone: 'sky',
  },
  {
    name: 'Syeta Crowdfunding',
    division: 'Syeta Finance',
    status: 'Visit Syeta Funding',
    body: 'A white-label platform for running fundraising campaigns: campaign pages, investor onboarding, payments and reporting.',
    href: CROWDFUNDING_URL,
    logo: { src: '/assets/products/syeta-funding-mark.png', width: 32, height: 45 },
    external: true,
    icon: 'coins',
    tone: 'sky',
  },
];

/* Every function we can staff as a remote team. */
export const remoteFunctions = [
  { name: 'Software engineering', detail: 'Web, mobile, backend, cloud and DevOps' },
  { name: 'AI and data', detail: 'LLM apps, automation, analytics' },
  { name: 'Design and product', detail: 'UI/UX, product design, research' },
  { name: 'QA and testing', detail: 'Manual and automated testing' },
  { name: 'Finance and accounting', detail: 'Bookkeeping, reporting, payroll' },
  { name: 'Debt recovery and collections', detail: 'Reminders, follow-ups, arrears tracking' },
  { name: 'Marketing', detail: 'Social media, content, performance ads, SEO' },
  { name: 'Sales and business development', detail: 'Lead generation, outreach, SDRs' },
  { name: 'Customer support', detail: 'Chat, email and phone support' },
  { name: 'Data entry and back office', detail: 'Data processing, admin, document handling' },
  { name: 'HR and recruitment', detail: 'Sourcing, screening, onboarding' },
  { name: 'Virtual assistants', detail: 'Scheduling, inbox, research, operations' },
];
