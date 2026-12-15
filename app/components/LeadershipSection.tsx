import { ArrowDown, ArrowRight, ChevronDown, MapPin } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import FiroseMark from './FiroseMark';
import styles from './leadership.module.css';

const EXECUTIVES = [
  { id: 'feroze', initials: 'FB', tone: 'sage', secondRole: true, quote: true },
  { id: 'razak', initials: 'AR', tone: 'clay', secondRole: true, quote: false },
  { id: 'srikanth', initials: 'GS', tone: 'mist', secondRole: false, quote: false },
] as const;

export default async function LeadershipSection() {
  const t = await getTranslations('leadershipPage');

  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <div>
          <p className={styles.eyebrow}>{t('eyebrow')}</p>
          <h1>{t('titleLine1')} {t('titleLine2')}</h1>
          <p className={styles.introText}>{t('teamIntro')}</p>
          <div className={styles.actions}>
            <a href="#leadership-team" className={styles.primary}>
              {t('meetTeam')} <ArrowDown size={17} aria-hidden="true" />
            </a>
            <Link href="/about/story" className={styles.secondary}>{t('ourStory')}</Link>
          </div>
        </div>
        <div className={styles.identity}>
          <FiroseMark />
          <div>
            <p>{t('founderEstablished')}</p>
            <span><MapPin size={15} aria-hidden="true" /> {t('founderLocation')}</span>
          </div>
        </div>
      </header>

      <section className={styles.founder} aria-labelledby="founder-name">
        <div className={styles.founderIdentity}>
          <span className={styles.founderMark} aria-hidden="true">SB</span>
          <div>
            <p className={styles.eyebrow}>{t('founderEyebrow')}</p>
            <h2 id="founder-name">{t('founderName')}</h2>
            <p className={styles.founderBio}>{t('founderIntro')}</p>
          </div>
        </div>
        <figure className={styles.founderQuote}>
          <span className={styles.quoteMark} aria-hidden="true">“</span>
          <blockquote>{t('founderQuote')}</blockquote>
          <figcaption>{t('founderAttribution')}</figcaption>
        </figure>
      </section>

      <section id="leadership-team" className={styles.team} aria-labelledby="team-title">
        <div className={styles.sectionHeading}>
          <h2 id="team-title">{t('teamHeading')}</h2>
        </div>
        <ul className={styles.teamGrid} role="list">
          {EXECUTIVES.map(({ id, initials, tone, secondRole, quote }) => {
            const name = t(`${id}Name`);
            return (
              <li key={id}>
                <article className={styles.profile} data-tone={tone} aria-labelledby={`leader-${id}`}>
                  <header className={styles.profileHeader}>
                    <span className={styles.monogram} aria-hidden="true">{initials}</span>
                    <div>
                      <h3 id={`leader-${id}`}>{name}</h3>
                      <p className={styles.primaryRole}>{t(`${id}Title1`)}</p>
                      {secondRole && <p className={styles.secondaryRole}>{t(`${id}Title2`)}</p>}
                    </div>
                  </header>
                  <details className={styles.details}>
                    <summary aria-label={`${t('profileLabel')}: ${name}`}>
                      {t('profileLabel')} <ChevronDown size={18} aria-hidden="true" />
                    </summary>
                    <div className={styles.profileBody}>
                      <p>{t(`${id}Bio`)}</p>
                      {quote && <blockquote>{t('ferozeQuote')}</blockquote>}
                    </div>
                  </details>
                </article>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={styles.closing} aria-labelledby="leadership-closing">
        <div>
          <p className={styles.eyebrow}>{t('closingEyebrow')}</p>
          <h2 id="leadership-closing">{t('closingTitle')}</h2>
          <p>{t('closingBody')}</p>
        </div>
        <div className={styles.actions}>
          <Link href="/brands" className={styles.primary}>{t('btnDivisions')} <ArrowRight size={17} aria-hidden="true" /></Link>
          <Link href="/business-with-us" className={styles.secondary}>{t('btnBusiness')}</Link>
        </div>
      </section>
    </div>
  );
}
