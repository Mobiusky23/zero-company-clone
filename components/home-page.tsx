import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import { copy, media, officialLinks, type Locale } from '@/data/site-content';

const cardImages = [media.gameplay1, media.gameplay2, media.gameplay3, media.progression];

export function HomePage({ locale = 'en' }: { locale?: Locale }) {
  const t = copy[locale];
  const prefix = locale === 'en' ? '' : `/${locale}`;
  const localHref = (href: string) => `${prefix}${href}`;

  return <main id="top">
    <SiteHeader locale={locale}/>
    <section className="hero yazs-hero" style={{backgroundImage:`url("${media.hero}")`}}>
      <div className="hero__shade"/>
      <div className="hero__content">
        <p className="hero__eyebrow">{t.eyebrow}</p>
        <div className="yazs-wordmark yazs-wordmark--hero" aria-hidden="true"><span>YET ANOTHER</span><strong>ZOMBIE</strong><b>SURVIVORS</b></div>
        <h1 className="sr-only">{t.title}</h1>
        <p className="hero__description">{t.description}</p>
        <div className="hero__stats">{t.stats.map(stat=><span key={stat}>{stat}</span>)}</div>
        <div className="hero__actions"><a className="button button--primary" href={localHref('/guides/beginner-guide')}>{t.primary}</a><a className="button button--ghost" href={officialLinks.trailer}>{t.trailer} <span aria-hidden="true">▶</span></a></div>
        <div className="hero__minor-links"><a href={localHref('/guides#best-team')}>{t.secondary}</a><a href={localHref('/guides#tier-list')}>{t.tertiary}</a></div>
      </div>
    </section>

    <div className="home-layout">
      <div className="home-main">
        <section className="start-section" aria-labelledby="start-title">
          <p className="section-kicker">{t.startEyebrow}</p><h2 id="start-title">{t.startTitle}</h2>
          <div className="guide-grid">{t.cards.map((card,index)=><a className="guide-card" href={index === 0 ? localHref(card.href) : localHref('/guides')} key={card.title}>
            <img src={cardImages[index]} alt=""/><div className="guide-card__body"><span>{card.number.padStart(2,'0')}</span><h3>{card.title}</h3><p>{card.description}</p><b aria-hidden="true">↗</b></div>
          </a>)}</div>
        </section>

        <section className="about-section" id="about">
          <div className="about-copy"><p className="section-kicker">Wiki &amp; Guide</p><h2>{t.aboutTitle}</h2>{t.paragraphs.map(p=><p key={p}>{p}</p>)}<a className="text-link" href={localHref('/guides')}>{t.aboutCta} →</a></div>
          <div className="about-media"><img src={media.progression} alt="Yet Another Zombie Survivors skill tree screen"/><dl>{t.facts.map(fact=><div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl></div>
        </section>

        <section className="codes-section" id="codes"><div><p className="section-kicker">{t.codesEyebrow}</p><h2>{t.codesTitle}</h2><p>{t.codesBody}</p></div><strong className="empty-code">{t.noCodes}</strong></section>
      </div>

      <aside className="home-sidebar">
        <section><h3>{t.sidebarTitle}</h3><nav><a href={localHref('/guides/beginner-guide')}>{t.primary}<span>↗</span></a><a href={localHref('/guides#best-team')}>{t.secondary}<span>↗</span></a><a href={localHref('/guides#tier-list')}>{t.tertiary}<span>↗</span></a></nav></section>
        <section><h3>{t.codesTitle}</h3><strong>{t.noCodes}</strong><p>{t.codesBody}</p></section>
        <section><h3>{t.officialTitle}</h3><nav><a href={officialLinks.game}>Official game page<span>↗</span></a><a href={officialLinks.discord}>Discord<span>↗</span></a><a href={officialLinks.youtube}>YouTube<span>↗</span></a><a href={officialLinks.steam}>Steam<span>↗</span></a></nav></section>
      </aside>
    </div>

    <section className="final-cta" style={{backgroundImage:`url("${media.gameplay3}")`}}><div><p className="section-kicker">Version 1.0</p><h2>{t.finalTitle}</h2><p>{t.finalBody}</p><div className="hero__actions"><a className="button button--primary" href={localHref('/guides/beginner-guide')}>{t.finalPrimary}</a><a className="button button--ghost" href={officialLinks.steam}>{t.finalSecondary}</a></div></div></section>
    <SiteFooter locale={locale}/>
  </main>;
}
