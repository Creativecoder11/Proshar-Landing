import Image from 'next/image';
import Link from 'next/link';
import Footer from '@/components/sections/Footer';

export const LEGAL_CONTACT = {
  company: 'Proshar',
  email: 'support@proshar.com',
  phone: '01711472619',
  address: '17/4 Kunipara Rd, Dhaka 1208, Bangladesh',
};

export type LegalBlock =
  | { type: 'p'; text: React.ReactNode }
  | { type: 'list'; items: { label?: string; text: React.ReactNode }[] };

export type LegalSection = {
  id: string;
  title: string;
  blocks: LegalBlock[];
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  effectiveDate: string;
  intro: React.ReactNode;
  sections: LegalSection[];
  otherPage: { href: string; label: string };
};

export function LegalPage({
  eyebrow,
  title,
  effectiveDate,
  intro,
  sections,
  otherPage,
}: LegalPageProps) {
  return (
    <main className="bg-[#0a0a0a]">
      {/* Top bar */}
      <header className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 md:px-0 py-5 flex items-center justify-between">
          <Link href="/" aria-label="Proshar home">
            <Image
              src="/assets/logo/Proshar White Logo.svg"
              alt="Proshar Logo"
              width={130}
              height={44}
              priority
            />
          </Link>
          <Link
            href="/"
            className="text-sm md:text-base text-gray-400 hover:text-[#FF5E32] transition-colors duration-200"
          >
            ← Back to home
          </Link>
        </div>
      </header>

      {/* Title */}
      <section className="max-w-7xl mx-auto px-4 md:px-0 pt-12 md:pt-20 pb-8 md:pb-12 border-b border-gray-800">
        <p className="text-sm font-medium uppercase tracking-wider text-[#FF5E32] mb-3">
          {eyebrow}
        </p>
        <h1 className="text-4xl md:text-6xl font-semibold text-white">
          {title}
        </h1>
        <p className="mt-4 text-sm md:text-base text-gray-400">
          Effective date: {effectiveDate}
        </p>
        <div className="mt-6 max-w-3xl text-base md:text-lg leading-relaxed text-gray-300">
          {intro}
        </div>
      </section>

      {/* Body */}
      <section className="max-w-7xl mx-auto px-4 md:px-0 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-16">
          {/* Table of contents */}
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-8">
              <p className="text-sm font-medium text-white mb-4">On this page</p>
              <ol className="space-y-2.5">
                {sections.map((section, i) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-sm text-gray-400 hover:text-[#FF5E32] transition-colors duration-200"
                    >
                      {i + 1}. {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          {/* Sections */}
          <div className="max-w-3xl space-y-10 md:space-y-12">
            {sections.map((section, i) => (
              <article key={section.id} id={section.id} className="scroll-mt-8">
                <h2 className="text-xl md:text-2xl font-semibold text-white mb-4">
                  {i + 1}. {section.title}
                </h2>
                <div className="space-y-4 text-sm md:text-base leading-relaxed text-gray-400">
                  {section.blocks.map((block, j) =>
                    block.type === 'p' ? (
                      <p key={j}>{block.text}</p>
                    ) : (
                      <ul key={j} className="space-y-2.5 pl-5 list-disc marker:text-[#FF5E32]">
                        {block.items.map((item, k) => (
                          <li key={k}>
                            {item.label && (
                              <span className="font-medium text-gray-200">{item.label} – </span>
                            )}
                            {item.text}
                          </li>
                        ))}
                      </ul>
                    )
                  )}
                </div>
              </article>
            ))}

            <div className="border-t border-gray-800 pt-8 text-sm md:text-base text-gray-400">
              Also read our{' '}
              <Link href={otherPage.href} className="text-[#FF5E32] hover:underline">
                {otherPage.label}
              </Link>
              .
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export function ContactBlock() {
  return (
    <span className="block mt-2 space-y-1">
      <span className="block font-medium text-gray-200">{LEGAL_CONTACT.company}</span>
      <span className="block">
        Email:{' '}
        <a href={`mailto:${LEGAL_CONTACT.email}`} className="text-[#FF5E32] hover:underline">
          {LEGAL_CONTACT.email}
        </a>
      </span>
      <span className="block">
        Phone:{' '}
        <a href={`tel:${LEGAL_CONTACT.phone}`} className="text-[#FF5E32] hover:underline">
          {LEGAL_CONTACT.phone}
        </a>
      </span>
      <span className="block">Address: {LEGAL_CONTACT.address}</span>
    </span>
  );
}
