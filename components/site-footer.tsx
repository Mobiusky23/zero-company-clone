import { officialLinks, type Locale } from '@/data/site-content';

const labels: Record<Locale,{follow:string;language:string;back:string;home:string;guides:string;privacy:string;terms:string}> = {
  en:{follow:'Official links',language:'Language',back:'Back to top',home:'Home',guides:'Guides',privacy:'Privacy',terms:'Terms'},
  ru:{follow:'Официальные ссылки',language:'Язык',back:'Наверх',home:'Главная',guides:'Гайды',privacy:'Конфиденциальность',terms:'Условия'},
  es:{follow:'Enlaces oficiales',language:'Idioma',back:'Volver arriba',home:'Inicio',guides:'Guías',privacy:'Privacidad',terms:'Términos'},
  de:{follow:'Offizielle Links',language:'Sprache',back:'Nach oben',home:'Start',guides:'Guides',privacy:'Datenschutz',terms:'Bedingungen'},
};

export function SiteFooter({ locale = 'en' }: { locale?: Locale }) {
  const t=labels[locale]; const prefix=locale==='en'?'':`/${locale}`;
  return <footer className="site-footer">
    <div className="social-row"><span>{t.follow}</span><div><a href={officialLinks.game}>Official site</a><a href={officialLinks.discord}>Discord</a><a href={officialLinks.youtube}>YouTube</a><a href={officialLinks.steam}>Steam</a></div></div>
    <div className="footer-tools"><a href="#top">{t.back} ↑</a></div>
    <div className="footer-about"><div className="yazs-wordmark yazs-wordmark--footer" aria-label="Yet Another Zombie Survivors"><span>YET ANOTHER</span><strong>ZOMBIE</strong><b>SURVIVORS</b></div><div><h2>Yet Another Zombie Survivors Wiki</h2><p>An independent, fan-made guide hub for Yet Another Zombie Survivors players. We organize current guides for teams, builds, characters, maps, items, platforms, and buying information. This site is not affiliated with or endorsed by Awesome Games Studio.</p><p>Yet Another Zombie Survivors is a squad-based bullet heaven roguelite about building powerful synergies against the undead.</p></div></div>
    <div className="footer-links"><nav><a href={`${prefix}/games/yet-another-zombie-survivors`}>{t.home}</a><a href={`${prefix}/guides`}>{t.guides}</a><a href="/privacy">{t.privacy}</a><a href="/terms">{t.terms}</a></nav><p>Fan-made community wiki. Game names and assets belong to their respective owners.</p></div>
  </footer>;
}
