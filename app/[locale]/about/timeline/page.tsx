import type { Metadata } from 'next';
import { storyText } from '../story/copy';
import { Link } from '@/i18n/navigation';
import MotionWrapper from '@/app/components/motion/MotionWrapper';
import { createPageMetadata } from '@/app/lib/seo';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return createPageMetadata({
    title: storyText(locale, 'Company Timeline'),
    description: 'Explore FIROSE Enterprises since its establishment in 2018 and the business heritage dating back to 1980.',
    path: '/about/timeline',
    locale,
  });
}

type Milestone = Readonly<{
  year: string;
  title: string;
  description: string;
}>;

const MILESTONES: Milestone[] = [
  {
    year: '1980',
    title: 'Business Heritage',
    description: 'The business and product heritage that later informed FIROSE Enterprises dates back to 1980.',
  },
  {
    year: '2018',
    title: 'FIROSE Enterprises Established',
    description: 'FIROSE Enterprises was established in Chennai, Tamil Nadu, India.',
  },
  {
    year: 'Today',
    title: 'Four Operating Divisions',
    description: 'FIROSE Enterprises operates AURÉVA by FIROSE, Femison, Neat & Fresh, and Future Beyond Technology (FBT).',
  },
];

export default async function TimelinePage({ params }: PageProps) {
  const { locale } = await params;
  const text = (value: string) => storyText(locale, value);
  return (
    <main id="main-content" className="fe-main fe-ambient-drift">
      <MotionWrapper delay={0.04}>
        <section className="fe-panel-strong p-5 sm:p-7 lg:p-8">
          <header className="grid gap-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8e4d37]">{text('Heritage')}</p>
            <h1 className="text-4xl font-normal text-[#20372c] sm:text-5xl">{text('Established 2018 · Roots Since 1980')}</h1>
            <p className="max-w-[72ch] text-[#53665c]">
              {text('The business and product heritage dates back to 1980. FIROSE Enterprises was established in 2018 and now operates four divisions.')}
            </p>
          </header>
        </section>
      </MotionWrapper>

      <MotionWrapper delay={0.1}>
        <section className="fe-panel p-5 sm:p-7 lg:p-8">
          <div className="relative">
            {/* Vertical timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#c8a86b44] via-[#c8a86b22] to-transparent lg:left-1/2 lg:-translate-x-px" aria-hidden="true" />

            <ol className="grid gap-8" role="list">
              {MILESTONES.map((milestone, index) => {
                const isEven = index % 2 === 0;
                return (
                  <li key={milestone.year} className="relative pl-12 lg:pl-0">
                    {/* Year badge (mobile: left side, desktop: center) */}
                    <div className={`absolute left-0 top-0 lg:left-1/2 lg:-translate-x-1/2 flex min-h-9 min-w-9 px-1 items-center justify-center rounded-full border border-[#20372c35] bg-[#20372c] text-xs font-medium text-[#f8f5ee] lg:px-3 lg:py-1.5`}>
                      <span className="hidden lg:inline">{text(milestone.year)}</span>
                      <span className="lg:hidden text-[9px]">{text(milestone.year)}</span>
                    </div>

                    {/* Content card */}
                    <div className={`rounded-2xl border border-[#20372c28] bg-[#eff2e9] p-4 transition duration-500 hover:-translate-y-0.5 hover:border-[#20372c70] lg:w-[calc(50%-2rem)] ${isEven ? 'lg:mr-auto' : 'lg:ml-auto'}`}>

                      <h2 className="mt-1 text-xl font-normal text-[#20372c] lg:mt-0" style={{ fontFamily: 'var(--font-display)' }}>
                        {text(milestone.title)}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#53665c]">{text(milestone.description)}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      </MotionWrapper>

      <MotionWrapper delay={0.16}>
        <section className="fe-panel p-5 sm:p-7">
          <h2 className="text-3xl font-normal text-[#20372c] sm:text-4xl">{text('Continue Exploring')}</h2>
          <p className="mt-2 max-w-[72ch] text-[#53665c]">
              {text('Learn more about our leadership, values, and the divisions that define Firose Enterprises.')}
            </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/about" className="fe-link-chip">{text('About Overview')}</Link>
            <Link href="/leadership" className="fe-link-chip">{text('Leadership')}</Link>
            <Link href="/brands" className="fe-btn-primary">{text('Explore Divisions')}</Link>
          </div>
        </section>
      </MotionWrapper>
    </main>
  );
}
