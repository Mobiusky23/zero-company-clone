import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import { copy, media, type Locale } from '@/data/site-content';
import { keywordPages } from '@/data/keyword-pages';

const images=[media.gameplay1,media.gameplay2,media.gameplay3,media.progression];
const featuredSlugs=['guide','best-team','tier-list','build'];
const categories=['Guide','Platform and Release','Cheats and Mods','Keys and Pricing'] as const;

export function GuidesPage({locale='en'}:{locale?:Locale}){
  const t=copy[locale]; const prefix=locale==='en'?'':`/${locale}`;
  return <main id="top"><SiteHeader locale={locale}/><section className="guides-hero">
    <div className="guides-intro"><p className="section-kicker">Wiki &amp; Guide</p><h1>{t.startTitle}</h1><p>{t.description}</p></div>
    <div className="guide-hub-grid">{t.cards.map((card,index)=><article id={index===1?'best-team':index===2?'tier-list':undefined} key={card.title}><img src={images[index]} alt=""/><div><span>{card.number.padStart(2,'0')}</span><h2>{card.title}</h2><p>{card.description}</p><a className="button button--primary" href={`${prefix}/guides/${featuredSlugs[index]}`}>{index===0?t.primary:'Read guide'}</a></div></article>)}</div>
    <section className="keyword-directory" aria-labelledby="all-guides"><p className="section-kicker">20 researched pages</p><h2 id="all-guides">All Keyword Guides</h2>{categories.map(category=><div className="keyword-group" key={category}><h3>{category}</h3><div>{keywordPages.filter(page=>page.category===category).map(page=><a href={`${prefix}/guides/${page.slug}`} key={page.slug}><span>{page.keyword}</span><b aria-hidden="true">↗</b><small>{page.description}</small></a>)}</div></div>)}</section>
  </section><SiteFooter locale={locale}/></main>;
}
