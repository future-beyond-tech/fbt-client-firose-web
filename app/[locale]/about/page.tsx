import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import BreadcrumbSchema from '@/app/components/BreadcrumbSchema';
import LeadershipCard from '@/app/components/LeadershipCard';
import MeaningBehindFirose from '@/app/components/MeaningBehindFirose';
import MotionWrapper from '@/app/components/motion/MotionWrapper';
import { corporateVisuals } from '@/app/lib/brandVisuals';
import { divisionCatalog, getDivisionPageHref, getDivisionWebsiteHref } from '@/app/lib/divisions';
import { divisionMessageKeys } from '@/app/lib/divisionMessages';
import { createPageMetadata } from '@/app/lib/seo';
import { Link } from '@/i18n/navigation';

type PageProps = {
  params: Promise<{ locale: string }>;
};

type AboutSignal = {
  label: string;
  value: string;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });

  return createPageMetadata({
    title: t('title'),
    description: t('description'),
    path: '/about',
    locale,
  });
}

export default async function AboutPage() {
  const tAbout = await getTranslations('about');
  const tCommon = await getTranslations('common');
  const tNav = await getTranslations('nav');
  const tDivisionCard = await getTranslations('divisionCard');
  const tDivisions = await getTranslations('divisions');
  const tLeadership = await getTranslations('leadershipPage');

  const aboutSignals: AboutSignal[] = [
    { label: tAbout('establishedLabel'), value: tAbout('establishedValue') },
    { label: tAbout('operatingModelLabel'), value: tAbout('operatingModelValue') },
    { label: tAbout('coreDisciplineLabel'), value: tAbout('coreDisciplineValue') },
    { label: tAbout('expansionLensLabel'), value: tAbout('expansionLensValue') },
  ];

  const differentiators = [
    {
      title: tAbout('corporatePrecision'),
      text: tAbout('corporatePrecisionDesc'),
    },
    {
      title: tAbout('visualClarity'),
      text: tAbout('visualClarityDesc'),
    },
    {
      title: tAbout('futureReady'),
      text: tAbout('futureReadyDesc'),
    },
  ];

  return (
    <main id="main-content" className="fe-main fe-ambient-drift">
      <BreadcrumbSchema items={[{ name: tNav('home'), href: '/' }, { name: tAbout('title'), href: '/about' }]} />
      <MotionWrapper delay={0.04}>
        <section className="fe-panel-strong relative isolate overflow-hidden p-0">
          <div aria-hidden="true" className="absolute inset-0 bg-[#f8f5ee]">
            <Image
              src={corporateVisuals.aboutHeroImage}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#f8f5ee] via-[#f8f5eef7] to-[#eff2e9ef]" />
          </div>

          <div className="relative grid gap-8 p-5 sm:p-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:p-10">
            <header className="grid content-start gap-4">
              <p className="inline-flex w-fit items-center rounded-full border border-[#20372c35] bg-[#f8f5ee] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#80503e]">
                {tAbout('companyOverview')}
              </p>

              <h1 className="max-w-[20ch] text-balance text-4xl font-normal leading-[1.05] text-[#20372c] sm:text-5xl lg:text-6xl">
                {tAbout('aboutTitle')}
              </h1>

              <p className="max-w-[64ch] text-sm leading-relaxed text-[#43584b] sm:text-base">{tAbout('aboutDesc')}</p>

              <div className="flex flex-wrap gap-2 pt-1">
                <Link href="/about/story" className="fe-btn-primary">
                  {tAbout('readFullStory')}
                </Link>
                <Link href="/brands" className="fe-link-chip">
                  {tCommon('exploreDivisions')}
                </Link>
                <Link href="/brands/future-beyond-technology" className="fe-link-chip">
                  {tDivisions('fbt')}
                </Link>
              </div>
            </header>

            <div className="grid gap-2 self-end">
              {aboutSignals.map((signal, index) => (
                <article
                  key={signal.label}
                  className="rounded-2xl border border-[#20372c28] bg-[#f8f5ee] px-4 py-3 backdrop-blur-sm transition duration-500 hover:-translate-y-0.5 hover:border-[#20372c70]"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#80503e]">{signal.label}</p>
                  <p className="mt-1 text-base font-medium text-[#20372c]">{signal.value}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </MotionWrapper>

      <MotionWrapper delay={0.1}>
        <section className="fe-panel p-5 sm:p-7">
          <header className="grid gap-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#80503e]">{tAbout('whatDefinesUs')}</p>
            <h2 className="text-3xl font-normal text-[#20372c] sm:text-4xl">{tAbout('cleanerExperience')}</h2>
            <p className="max-w-[72ch] text-[#43584b]">{tAbout('cleanerDesc')}</p>
          </header>

          <div className="mt-4 grid gap-3 lg:grid-cols-3">
            {differentiators.map((item) => (
              <article
                key={item.title}
                className="group rounded-2xl border border-[#20372c28] bg-[#f8f5ee] p-4 transition duration-500 hover:-translate-y-0.5 hover:border-[#20372c70] hover:bg-[#e4e9de]"
              >
                <h3 className="text-2xl font-normal text-[#20372c]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#43584b]">{item.text}</p>
              </article>
            ))}
          </div>
        </section>
      </MotionWrapper>

      <MotionWrapper delay={0.16}>
        <section className="fe-panel p-5 sm:p-7 lg:p-8">
          <div className="grid gap-5 lg:grid-cols-[1.03fr_0.97fr] lg:items-center">
            <div className="fe-interactive-media fe-shine relative overflow-hidden rounded-3xl border border-[#e0c8933d]">
              <div className="relative h-[300px] sm:h-[360px]">
                <Image
                  src={corporateVisuals.aboutValuesImage}
                  alt="Firose leadership and strategic collaboration"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1023px) 100vw, 46vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090807e8] via-[#0908079e] to-transparent" />
              </div>

              <p className="absolute bottom-3 left-3 rounded-full border border-[#20372c35] bg-[#f8f5ee] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#20372c]">
                {tAbout('longHorizon')}
              </p>
            </div>

            <article className="rounded-3xl border border-[#20372c28] bg-[#f8f5ee] p-5 sm:p-6">
              <h2 className="text-3xl font-normal text-[#20372c] sm:text-4xl">{tAbout('leadershipMessage')}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#43584b] sm:text-base">{tAbout('leadershipQuote')}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#43584b] sm:text-base">{tAbout('leadershipObjective')}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                <Link href="/contact" className="fe-btn-primary">
                  {tAbout('contactCorporate')}
                </Link>
                <Link href="/business-with-us" className="fe-link-chip">
                  {tCommon('businessWithUs')}
                </Link>
              </div>
            </article>
          </div>
        </section>
      </MotionWrapper>

      <MotionWrapper
        delay={0.22}
        className="[&_article]:border-[#20372c28]! [&_article]:bg-[#f8f5ee]! [&_article:hover]:bg-[#e4e9de]! [&_article_p[aria-hidden=true]]:bg-[#e4e9de]!"
      >
        <MeaningBehindFirose />
      </MotionWrapper>

      <MotionWrapper delay={0.25}>
        <section className="fe-panel p-5 sm:p-7">
          <header className="grid gap-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#80503e]">{tAbout('leadership')}</p>
            <h2 className="text-3xl font-normal text-[#20372c] sm:text-4xl">{tAbout('peopleBehind')}</h2>
            <p className="max-w-[72ch] text-[#43584b]">{tAbout('leadershipDesc')}</p>
          </header>

          <div className="mt-4 grid gap-4 lg:grid-cols-2 [&_article]:border-[#20372c28]! [&_article]:bg-[#f8f5ee]! [&_article_div[aria-hidden=true]]:bg-[#e4e9de]!">
            <LeadershipCard
              name="Feroze Basha"
              title={tLeadership('ferozeTitle1')}
              bio={tLeadership('ferozeBio')}
            />
            <LeadershipCard
              name="Gorantla Srikanth"
              title={tLeadership('srikanthTitle1')}
              bio={tLeadership('srikanthBio')}
            />
          </div>

          <div className="mt-4">
            <Link href="/leadership" className="fe-link-chip">
              {tAbout('viewFullLeadership')}
            </Link>
          </div>
        </section>
      </MotionWrapper>

      <MotionWrapper delay={0.27}>
        <section className="fe-panel p-5 sm:p-7">
          <header className="grid gap-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#80503e]">{tAbout('heritage')}</p>
            <h2 className="text-3xl font-normal text-[#20372c] sm:text-4xl">{tAbout('since1980')}</h2>
            <p className="max-w-[72ch] text-[#43584b]">{tAbout('heritageDesc')}</p>
          </header>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <article className="rounded-2xl border border-[#20372c28] bg-[#f8f5ee] p-4 transition duration-500 hover:-translate-y-0.5 hover:border-[#20372c70]">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#80503e]">1980</p>
              <h3 className="mt-1 text-xl font-normal text-[#20372c]" style={{ fontFamily: 'var(--font-display)' }}>
                {tAbout('foundationTitle')}
              </h3>
              <p className="mt-1.5 text-sm text-[#43584b]">{tAbout('foundationDesc')}</p>
            </article>
            <article className="rounded-2xl border border-[#20372c28] bg-[#f8f5ee] p-4 transition duration-500 hover:-translate-y-0.5 hover:border-[#20372c70]">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#80503e]">2018</p>
              <h3 className="mt-1 text-xl font-normal text-[#20372c]" style={{ fontFamily: 'var(--font-display)' }}>
                {tAbout('fbtLaunchTitle')}
              </h3>
              <p className="mt-1.5 text-sm text-[#43584b]">{tAbout('fbtLaunchesDesc')}</p>
            </article>
            <article className="rounded-2xl border border-[#20372c28] bg-[#f8f5ee] p-4 transition duration-500 hover:-translate-y-0.5 hover:border-[#20372c70]">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#80503e]">Today</p>
              <h3 className="mt-1 text-xl font-normal text-[#20372c]" style={{ fontFamily: 'var(--font-display)' }}>
                {tAbout('integrationTitle')}
              </h3>
              <p className="mt-1.5 text-sm text-[#43584b]">{tAbout('integrationDesc')}</p>
            </article>
          </div>

          <div className="mt-4">
            <Link href="/about/timeline" className="fe-link-chip">
              {tAbout('viewFullTimeline')}
            </Link>
          </div>
        </section>
      </MotionWrapper>

      <MotionWrapper delay={0.32}>
        <section className="fe-panel p-5 sm:p-7">
          <header className="grid gap-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#80503e]">{tAbout('groupDivisions')}</p>
            <h2 className="text-3xl font-normal text-[#20372c] sm:text-4xl">{tAbout('continueJourney')}</h2>
            <p className="max-w-[72ch] text-[#43584b]">{tAbout('continueDesc')}</p>
          </header>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {divisionCatalog.map((division) => {
              const divisionPageHref = getDivisionPageHref(division);
              const divisionWebsiteHref = getDivisionWebsiteHref(division);
              const keys = divisionMessageKeys[division.id];
              const divisionName = tDivisions(keys.name);
              const divisionCategory = tDivisions(keys.category);
              const divisionDescription = tDivisions(keys.description);

              return (
                <article
                  key={division.id}
                  className="group overflow-hidden rounded-2xl border border-[#20372c28] bg-[#f8f5ee] transition duration-500 hover:-translate-y-0.5 hover:border-[#20372c70]"
                >
                  <Link href={divisionPageHref} aria-label={tDivisionCard('openDivision', { name: divisionName })}>
                    <div className="relative h-36 overflow-hidden">
                      <Image
                        src={division.image}
                        alt={division.imageAlt}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-[1.04]"
                        sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090807e2] to-transparent" />
                      <p className="absolute bottom-2 left-2 rounded-full border border-[#20372c35] bg-[#f8f5ee] px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#20372c]">
                        {divisionCategory}
                      </p>
                    </div>
                  </Link>

                  <div className="grid gap-2 p-4">
                    <h3 className="text-2xl font-normal text-[#20372c]">{divisionName}</h3>
                    <p className="text-sm text-[#43584b]">{divisionDescription}</p>

                    <a
                      href={divisionWebsiteHref}
                      target="_self"
                      rel="noopener noreferrer"
                      className="fe-link-chip w-fit"
                      aria-label={tDivisionCard('visitExternal', { name: divisionName })}
                    >
                      {tCommon('visitWebsite')}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </MotionWrapper>
    </main>
  );
}
