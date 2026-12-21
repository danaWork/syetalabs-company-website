import Image from 'next/image';

const companies = [
  { name: 'Axienta', logo: 'axi.png' },
  { name: 'LB Finance', logo: 'download (6).png' },
  { name: 'HungerLink', logo: 'hunger.png' },
  { name: 'BooleanLabs', logo: 'noolean.png' },
  { name: 'SilverLeap', logo: 'silver.png' },
];

export default function PastClientsSection() {
  return (
    <section className="border-y border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 sm:px-8 md:flex-row md:items-center md:gap-12">
        <p className="shrink-0 text-sm leading-snug text-ink-soft md:w-40">
          Some of the teams we&apos;ve worked with
        </p>
        <ul className="grid flex-1 grid-cols-3 items-center gap-6 sm:grid-cols-5">
          {companies.map((c) => (
            <li key={c.name} className="flex justify-center rounded-md bg-[#2b3f47] p-2">
              <Image
                src={`/assets/other-companies/${c.logo}`}
                alt={c.name}
                width={120}
                height={120}
                className="h-16 w-auto object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
