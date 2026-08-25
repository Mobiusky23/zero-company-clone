const official = 'https://awesomegamesstudio.com/blog/yazs/';
const steam = 'https://store.steampowered.com/app/2163330/Yet_Another_Zombie_Survivors/';

type Locale = 'en' | 'ru' | 'es' | 'de';

const labels: Record<Locale, { guides: string; about: string; codes: string; play: string; account: string }> = {
  en: { guides: 'Guides', about: 'About Game', codes: 'Codes', play: 'Play on Steam', account: 'Community' },
  ru: { guides: 'Гайды', about: 'Об игре', codes: 'Коды', play: 'Играть в Steam', account: 'Сообщество' },
  es: { guides: 'Guías', about: 'Sobre el juego', codes: 'Códigos', play: 'Jugar en Steam', account: 'Comunidad' },
  de: { guides: 'Guides', about: 'Über das Spiel', codes: 'Codes', play: 'Auf Steam spielen', account: 'Community' },
};

export function SiteHeader({ locale = 'en' }: { locale?: Locale }) {
  const t = labels[locale];
  const prefix = locale === 'en' ? '' : `/${locale}`;
  const home = `${prefix}/games/yet-another-zombie-survivors`;
  return <>
    <div className="ea-bar"><a href={official}>Awesome Games Studio</a><a href="https://discord.com/invite/m4JfXuS" aria-label={t.account}>◉</a></div>
    <nav className="game-nav" aria-label="Main">
      <a href={home} className="yazs-wordmark yazs-wordmark--nav"><span>YET ANOTHER</span><strong>ZOMBIE</strong><b>SURVIVORS</b></a>
      <div className="game-nav__links"><a href={`${prefix}/guides`}>{t.guides}</a><a href={`${home}#about`}>{t.about}</a><a href={`${home}#codes`}>{t.codes}</a></div>
      <a className="button button--primary game-nav__cta" href={steam}>{t.play}<span>›</span></a>
    </nav>
  </>;
}
