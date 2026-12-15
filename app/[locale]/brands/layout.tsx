import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { divisionCatalog, getDivisionPageHref } from '@/app/lib/divisions';
import styles from './brands.module.css';

export default async function BrandsLayout({ children }: Readonly<{ children: ReactNode }>) {
  const t = await getTranslations('nav');

  return (
    <div className={styles.brandsShell}>
      <nav className={styles.brandsNav} aria-label={t('ourDivisionsMenu')}>
        <Link href="/brands">{t('ourDivisions')}</Link>
        {divisionCatalog.map((division) => (
          <Link key={division.id} href={getDivisionPageHref(division)}>{division.name}</Link>
        ))}
      </nav>
      <div className={styles.brandsBody}>{children}</div>
    </div>
  );
}
