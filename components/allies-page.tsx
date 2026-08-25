import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';

const allies = [
  ['runa','Runa Blask','https://drop-assets.ea.com/images/48td1qnbDceB5U6rIY1Q8r/83e1fa12b7caa933e20dd75c84e6317f/StarWarsZeroCompany_Runa_1x1.jpg?im=Resize=(1280)&q=85'],
  ['bennic','Bennic Halloren','https://drop-assets.ea.com/images/4BjHJ0VSyEH9Hxlwetw4wv/906b65d5929c878e61a653b8d6e8618c/StarWarsZeroCompany_Bennic_1x1.jpg?im=Resize=(1280)&q=85'],
  ['neesh','Neesh Renark','https://drop-assets.ea.com/images/3iQ4BV3fcVcJrXP36lBqEq/27f6fe9fca0c088dbc8af10d49d88b79/StarWarsZeroCompany_Neesh_1x1.jpg?im=Resize=(1280)&q=85'],
  ['meevo','M-3VO','https://drop-assets.ea.com/images/4sgd2ebEgzXQRmL9zExBCg/45763df4ff7d621e90393b88193ee347/StarWarsZeroCompany_M3VO_1x1.jpg?im=Resize=(1280)&q=85'],
] as const;

export function AlliesPage({locale='en'}:{locale?:'en'|'zh-hans'}){
  const zh=locale==='zh-hans'; const root=zh?'/zh-hans/games/starwars/zero-company':'/games/starwars/zero-company';
  return <main id="top"><SiteHeader locale={locale}/><section className="allies-hero"><div className="allies-intro"><h1>{zh?'团队':'The Team'}</h1><p>{zh?'胜利不仅取决于战场上的干员，幕后支援人员同样确保每一次任务顺利完成。前往“巢穴”，认识让零号连队随时准备应对挑战的伙伴。':"The fight isn't just won by your Operators on the battlefield, there's also a behind-the-scenes support staff that ensures that every mission goes off without a hitch. Head to the Den and meet the crew that helps Zero Company to be ready for anything."}</p></div><div className="ally-grid">{allies.map(([slug,name,img])=><a href={`${root}/allies-hub/${slug}`} key={slug}><img src={img} alt={name}/><h3>{name}</h3><span>↗</span></a>)}</div></section><SiteFooter locale={locale}/></main>
}
