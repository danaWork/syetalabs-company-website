import Image from 'next/image';

const companies = [
  { name: 'Axienta', logo: 'axi.png' },
  { name: 'LB Finance', logo: 'download (6).png' },
  { name: 'HungerLink', logo: 'hunger.png' },
  { name: 'BooleanLabs', logo: 'noolean.png' },
  { name: 'SilverLeap', logo: 'silver.png' },
  { name: 'Marx', logo: 'marx.svg' },
];

export default function PastClientsSection({ label = 'Trusted by teams at' }: { label?: string }) {
  const row = [...companies, ...companies, ...companies, ...companies];
  return (
    <section className="border-b border-white/10 bg-night py-12 text-white">
      <p className="text-center text-sm font-medium text-white/55">{label}</p>
      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="animate-marquee flex w-max items-center gap-6">
          {row.map((c, i) => (
            <li key={i} className="flex h-20 w-44 shrink-0 items-center justify-center rounded-xl bg-white px-4" aria-hidden={i >= companies.length}>
              <Image src={`/assets/other-companies/${c.logo}`} alt={c.name} width={110} height={110} className="h-16 w-auto object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
