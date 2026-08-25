import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';

export function LegalPage({kind}:{kind:'privacy'|'terms'}){
  const privacy=kind==='privacy';
  return <main id="top"><SiteHeader/><article className="article-page legal-page"><header className="article-head"><div className="article-tags"><span>Yet Another Zombie Survivors Wiki</span></div><h1>{privacy?'Privacy':'Terms'}</h1></header><div className="article-body"><p>This is an independent, fan-made guide website for Yet Another Zombie Survivors. It is not affiliated with or endorsed by Awesome Games Studio.</p>{privacy?<><h2>Privacy information</h2><p>Site operator, contact details, analytics provider, cookie policy and data-retention terms: <strong>待确认</strong>.</p><p>Until those details are confirmed, this page does not claim that personal data is collected, stored, shared or not collected.</p></>:<><h2>Use of this website</h2><p>This website provides community-organized game information. Operator identity, governing law, contact details and the final terms of use: <strong>待确认</strong>.</p><p>Game names and official media remain the property of their respective owners.</p></>}</div></article><SiteFooter/></main>;
}
