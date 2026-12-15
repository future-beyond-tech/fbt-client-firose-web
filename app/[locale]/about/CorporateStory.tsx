import Image from 'next/image';
import { storyText } from './story/copy';
import { Link } from '@/i18n/navigation';
import MotionWrapper from '@/app/components/motion/MotionWrapper';
import { corporateVisuals } from '@/app/lib/brandVisuals';
import { companyConfig } from '@/app/lib/company';
import { FBT_WEBSITE_URL } from '@/app/lib/divisions';

const storyMilestones = [
  {
    year: '1980',
    title: 'Business Heritage',
    text: 'The business and product heritage that later informed FIROSE Enterprises dates back to 1980.',
  },
  {
    year: '2018',
    title: 'FIROSE Enterprises Established',
    text: 'FIROSE Enterprises was established in Chennai, creating a corporate platform for its operating businesses.',
  },
  {
    year: 'Today',
    title: 'Four Operating Divisions',
    text: 'FIROSE Enterprises operates AURÉVA by FIROSE, Femison, Neat & Fresh, and Future Beyond Technology (FBT).',
  },
] as const;

const storyPrinciples = [
  {
    title: 'Product Integrity Focus',
    text: 'Product information and quality evidence are reviewed before publication.',
  },
  {
    title: 'Measured Expansion',
    text: 'We scale divisions through clear category strategy and responsible market execution.',
  },
  {
    title: 'Future-Ready Thinking',
    text: 'We connect long-standing business heritage with modern AI and cybersecurity capability.',
  },
] as const;

function ExternalLinkIcon({ className }: Readonly<{ className?: string }>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 4h8v8" />
      <path d="M7 13l9-9" />
      <path d="M16 11v5H4V4h5" />
    </svg>
  );
}

export default function CorporateStory({ locale }: { locale: string }) {
  const text = (value: string) => storyText(locale, value);
  return (
    <>
      <MotionWrapper delay={0.04}>
        <section className="fe-panel-strong relative isolate overflow-hidden p-0">
        <div aria-hidden="true" className="absolute inset-0 bg-[#f8f5ee]">
          <Image
            src={corporateVisuals.storyHeroImage}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#f8f5ee] via-[#f8f5eef7] to-[#eff2e9ef]" />
        </div>

        <div className="relative grid gap-8 p-5 sm:p-7 lg:grid-cols-[1.14fr_0.86fr] lg:gap-10 lg:p-10">
          <header className="grid content-start gap-4">
            <p className="inline-flex w-fit items-center rounded-full border border-[#20372c35] bg-[#f8f5ee] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#80503e]">
              {text('Established 2018 · Roots Since 1980')}
            </p>

            <h1 className="max-w-[18ch] text-balance text-4xl font-normal leading-[1.05] text-[#20372c] sm:text-5xl lg:text-6xl">
              {text('Our Story')}
            </h1>

            <p className="max-w-[66ch] text-sm leading-relaxed text-[#43584b] sm:text-base">
              {text('FIROSE Enterprises was established in 2018, building on business and product heritage that dates back to 1980. Today, its four divisions span consumer products and enterprise technology.')}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <Link href="/about" className="fe-link-chip">
              {text('Back to About')}
            </Link>
              <Link href="/brands" className="fe-link-chip">
              {text('Explore Divisions')}
            </Link>
              <a
                href={FBT_WEBSITE_URL}
                target="_self"
                rel="noopener noreferrer"
                className="fe-btn-primary inline-flex items-center gap-1.5"
                aria-label={`${text('Visit FBT')} (Future Beyond Technology)`}
              >
              {text('Visit FBT')}
            <ExternalLinkIcon className="h-4 w-4" />
              </a>
            </div>
          </header>

          <div className="grid gap-2 self-end">
            <article className="rounded-2xl border border-[#20372c28] bg-[#f8f5ee] px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#80503e]">{text('Enterprise Position')}</p>
              <p className="mt-1 text-base font-medium text-[#20372c]">{text('Multi-Division Group')}</p>
            </article>
            <article className="rounded-2xl border border-[#20372c28] bg-[#f8f5ee] px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#80503e]">{text('Operating Strength')}</p>
              <p className="mt-1 text-base font-medium text-[#20372c]">{text('Consumer Products + Technology')}</p>
            </article>
            <article className="rounded-2xl border border-[#20372c28] bg-[#f8f5ee] px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#80503e]">{text('Growth Lens')}</p>
              <p className="mt-1 text-base font-medium text-[#20372c]">{text('Quality-Led Expansion')}</p>
            </article>
          </div>
        </div>
        </section>
      </MotionWrapper>

      <MotionWrapper delay={0.1}>
        <section className="fe-panel p-5 sm:p-7">
        <header className="grid gap-2">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#80503e]">{text('Timeline')}</p>
          <h2 className="text-3xl font-normal text-[#20372c] sm:text-4xl">{text('The FIROSE Evolution')}</h2>
          <p className="max-w-[72ch] text-[#43584b]">
              {text('Every chapter strengthened our ability to serve markets with confidence, consistency, and category precision.')}
            </p>
        </header>

        <ol className="mt-5 grid gap-3 lg:grid-cols-3">
          {storyMilestones.map((milestone) => (
            <li key={milestone.year}>
              <article className="group h-full rounded-2xl border border-[#20372c28] bg-[#f8f5ee] p-4 transition duration-500 hover:-translate-y-0.5 hover:border-[#20372c70] hover:bg-[#e4e9de]">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#80503e]">{text(milestone.year)}</p>
                <h3 className="mt-2 text-2xl font-normal text-[#20372c]">{text(milestone.title)}</h3>
                <p className="mt-2 text-sm text-[#43584b]">{text(milestone.text)}</p>
              </article>
            </li>
          ))}
        </ol>
        </section>
      </MotionWrapper>

      <MotionWrapper delay={0.16}>
        <section className="fe-panel p-5 sm:p-7 lg:p-8">
        <div className="grid gap-5 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div className="fe-interactive-media fe-shine relative overflow-hidden rounded-3xl border border-[#20372c28]">
            <div className="relative h-[300px] sm:h-[360px]">
              <Image
                src={corporateVisuals.storyOperationsImage}
                alt="FIROSE corporate operations presentation"
                fill
                className="object-cover"
                sizes="(max-width: 1023px) 100vw, 46vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090807ea] via-[#090807a8] to-transparent" />
            </div>
            <p className="absolute bottom-3 left-3 rounded-full border border-[#20372c35] bg-[#f8f5ee] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#20372c]">
              {text('Built on Process Discipline')}
            </p>
          </div>

          <article className="rounded-3xl border border-[#20372c28] bg-[#f8f5ee] p-5 sm:p-6">
            <h2 className="text-3xl font-normal text-[#20372c] sm:text-4xl">{text('From Product to Platform')}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#43584b] sm:text-base">
              {text('FIROSE is not just a brand owner. We are a systems-driven enterprise that designs category-focused product experiences while building durable operating capability behind every division.')}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#43584b] sm:text-base">
              {text('This is how the group presents heritage consumer products and enterprise technology under one corporate identity while keeping each division distinct.')}
            </p>

            <div className="mt-5 grid gap-2 sm:grid-cols-3">
              {storyPrinciples.map((item) => (
                <article key={item.title} className="rounded-2xl border border-[#20372c28] bg-[#eff2e9] p-3">
                  <h3 className="text-xl font-normal text-[#20372c]">{text(item.title)}</h3>
                  <p className="mt-1 text-sm text-[#43584b]">{text(item.text)}</p>
                </article>
              ))}
            </div>
          </article>
        </div>
        </section>
      </MotionWrapper>

      <MotionWrapper delay={0.24}>
        <section className="fe-panel p-5 sm:p-7 lg:p-8">
        <div className="grid gap-5 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
          <article className="rounded-3xl border border-[#20372c28] bg-[#f8f5ee] p-5 sm:p-6">
            <h2 className="text-3xl font-normal text-[#20372c] sm:text-4xl">{text('Looking Ahead')}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#43584b] sm:text-base">
              {text('FIROSE is continuing to develop its consumer-product categories and technology capability through its four operating divisions.')}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#43584b] sm:text-base">
              {text('We continue to scale responsibly while preserving the core values that shaped our journey from day one.')}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={companyConfig.social.indiaMart}
                target="_blank"
                rel="noopener noreferrer"
                className="fe-btn-primary"
              >
              {text('Visit IndiaMART')}
            </a>
              <Link href="/contact" className="fe-link-chip">
              {text('Contact Corporate Team')}
            </Link>
            </div>
          </article>

          <div className="fe-interactive-media fe-shine relative overflow-hidden rounded-3xl border border-[#20372c28]">
            <div className="relative h-[300px] sm:h-[360px]">
              <Image
                src={corporateVisuals.storyQualityImage}
                alt="FIROSE corporate quality presentation"
                fill
                className="object-cover"
                sizes="(max-width: 1023px) 100vw, 46vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090807ea] via-[#090807a8] to-transparent" />
            </div>
            <p className="absolute bottom-3 left-3 rounded-full border border-[#20372c35] bg-[#f8f5ee] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#20372c]">
              {text('Future-Ready Enterprise Mindset')}
            </p>
          </div>
        </div>
        </section>
      </MotionWrapper>
    </>
  );
}
