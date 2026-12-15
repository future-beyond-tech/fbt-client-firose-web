import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import LeadershipSection from '@/app/components/LeadershipSection';
import { createPageMetadata } from '@/app/lib/seo';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'leadershipPage' });
  return createPageMetadata({
    title: t('title'),
    description: t('description'),
    path: '/leadership',
    locale,
  });
}

export default function LeadershipPage() {
  return (
    <main id="main-content">
      <LeadershipSection />
    </main>
  );
}
