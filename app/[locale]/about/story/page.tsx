import type { Metadata } from 'next';
import CorporateStory from '../CorporateStory';
import { storyText } from './copy';
import { createPageMetadata } from '@/app/lib/seo';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return createPageMetadata({
    title: storyText(locale, 'Our Story'),
    description: 'Learn how FIROSE Enterprises, established in 2018, builds on business and product heritage dating back to 1980.',
    path: '/about/story',
    locale,
  });
}

export default async function CorporateStoryPage({ params }: PageProps) {
  const { locale } = await params;
  return (
    <main id="main-content" className="fe-main fe-ambient-drift">
      <CorporateStory locale={locale} />
    </main>
  );
}
