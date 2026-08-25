'use client';

import { useState } from 'react';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';

const assets = {
  logo: 'https://drop-assets.ea.com/images/i1XBRrbTLisQq0DcX11MD/5dd713de588bcc95cb4503abe183c216/zerocompany-primary-logo-white.png?im=Resize=(900)&q=85',
  hero: 'https://drop-assets.ea.com/images/4EptW7JlREJbAF1co4WWQM/9eea4b7804b1d2cac4443057a7f9d3e0/SWZC-keyart-16x9__1_.jpg?im=Resize=(1920)&q=85',
  final: 'https://drop-assets.ea.com/images/4wfTWNxjwTTVBybnOWVIyM/1248ea5289e4cab0f618f86c15652db4/swzc-16x9.png?im=AspectCrop=(16,9),xPosition=.5,yPosition=.5;Resize=(1280)&q=85',
  operators: 'https://drop-assets.ea.com/images/3a2P3afAGVeox6QuKnK439/6bdad70c0ea8a313c32f45ae1049be55/SWZC_Operators_SquadLineUp_Still_16x9.jpg?im=AspectCrop=(16,9),xPosition=.5,yPosition=.5;Resize=(1280)&q=85',
  enemies: 'https://drop-assets.ea.com/images/7GkyOIzyuc3Yk9WYT2CFtk/b0454b1c1c88dc2a71223ed8b394a454/StarWarsZeroCompany_InfiniteCoil_1x1.jpg?im=AspectCrop=(16,9),xPosition=.5,yPosition=.5;Resize=(1280)&q=85',
  five: 'https://drop-assets.ea.com/images/4cTeypCT8xX4XR6XWwvCgL/5e54336f3a16efc31c6e077b6cb96506/SWZC_CombatIQ-Video-1_16x9.jpg?im=AspectCrop=(16,9),xPosition=.5,yPosition=.5;Resize=(1280)&q=85',
  preorder: 'https://drop-assets.ea.com/images/6orXJbonzE74g7lcprG3mz/35cf777003c3a937a9171f9d3d2608a7/BeautyShot_PreOrder_1x1_1440x1440.jpg?im=Resize=(1280)&q=85',
  republic: 'https://drop-assets.ea.com/images/3F85DyuhXVOJ5uMdqdBoUH/4ad7dad791ad8a4064f34a4965644581/troopers.png?im=AspectCrop=(4,3),xPosition=.5,yPosition=.5;Resize=(1280)&q=85',
  shadow: 'https://drop-assets.ea.com/images/1gj43JOAa9S5QZ5IhDsM3d/648f7dff7d3c20417bbb7ab1795e1021/last_tiem.png?im=AspectCrop=(4,3),xPosition=.5,yPosition=.5;Resize=(1280)&q=85',
  guns: 'https://drop-assets.ea.com/images/6Sy9HMjOo308jrB4KnUMRP/dd2faa67543b79ea7b09bd47ba1fb99c/guns_again.png?im=AspectCrop=(4,3),xPosition=.5,yPosition=.5;Resize=(1280)&q=85',
  feature: 'https://drop-assets.ea.com/images/14D7bRY30ZYKUOuqoAY9KH/1c96222887d47edc86c710796cf8c129/SWZC_PreOrder_HD_Choose_Your_Path_To_Victory.jpg?im=AspectCrop=(16,9),xPosition=.5,yPosition=.5;Resize=(1280)&q=85',
  news: 'https://drop-assets.ea.com/images/6zaJv42wpXWWFnQgY3PZxb/283ff0feda23a2fe4452dd5a501e9056/30.jpg?im=AspectCrop=(16,9),xPosition=.5,yPosition=.5;Resize=(1280)&q=85',
  cta: 'https://drop-assets.ea.com/images/4EptW7JlREJbAF1co4WWQM/9eea4b7804b1d2cac4443057a7f9d3e0/SWZC-keyart-16x9__1_.jpg?im=Resize=(1920)&q=85',
};

type Copy = {
  about:string; description:string; available:string; preorder:string; trailer:string; media:Array<[string,string]>;
  rewards:string; rewardsBody:string; features:string; news:string; latest:string; seeAll:string; follow:string; signup:string; signupBody:string;
};

const copy: Record<'en'|'zh-hans', Copy> = {
  en:{about:'Star Wars Zero Company™',description:'Command an elite squad through a gritty and authentic story in Star Wars Zero Company™, a single-player turn-based tactics game developed by Bit Reactor in collaboration with Electronic Arts and Lucasfilm Games. Launching on PC, PlayStation®5, and Xbox Series X|S on August 27, 2026.',available:'Available on',preorder:'Pre-order Now',trailer:'Watch Trailer',media:[['FINAL TRAILER','Prepare to take charge of the galaxy’s most cunning operatives and get a deeper look at the cinematic original story.'],['Operators','Maximize every Operator on Zero Company. Learn each specialty and use them to your tactical advantage.'],['Enemies','Keep your friends close, and your enemies closer. Learn more about the ever-elusive Infinite Coil.'],['5 Things to Know','Every decision could be the difference between life and death for Zero Company.']],rewards:'Pre-Order & Deluxe Edition Rewards',rewardsBody:'Pre-order any edition to outfit your droids with the Crystalline Astromech Cosmetic Pack. Plus, unlock unique Clone Wars era cosmetics with the Deluxe Edition.',features:'Features',news:'News',latest:'Latest News',seeAll:'See all',follow:'Follow us',signup:'STAY UP TO DATE WITH STAR WARS ZERO COMPANY™',signupBody:'Sign up for our newsletter to stay up-to-date for all things Star Wars Zero Company and more!'},
  'zh-hans':{about:'星球大战：零号连队™',description:'在《星球大战：零号连队™》这款单人回合制战术游戏中，指挥一支精英小队，体验真实而残酷的原创故事。游戏由 Bit Reactor 联合 Electronic Arts 与 Lucasfilm Games 开发，将于 2026 年 8 月 27 日登陆 PC、PlayStation®5 和 Xbox Series X|S。',available:'登陆平台',preorder:'立即预购',trailer:'观看预告片',media:[['最终预告片','指挥银河系最精明的行动人员，深入了解这段电影化原创故事。'],['干员','发挥零号连队每位干员的全部潜力，了解其专长并取得战术优势。'],['敌人','知己知彼。了解神秘莫测的“无限之环”，制定你的策略。'],['你需要知道的 5 件事','你的每个决定都可能影响零号连队的生死。']],rewards:'预购与豪华版奖励',rewardsBody:'预购任意版本即可获得水晶宇航技工机器人外观包。购买豪华版还可解锁克隆人战争时代主题的独特外观。',features:'特色',news:'新闻',latest:'最新新闻',seeAll:'查看全部',follow:'关注我们',signup:'获取《星球大战：零号连队™》最新消息',signupBody:'订阅新闻通讯，获取《星球大战：零号连队》与 EA 的最新动态！'}
};

const mediaImages = [assets.final,assets.operators,assets.enemies,assets.five];
const rewardCards = [[assets.preorder,'Crystalline Astromech Cosmetic Pack'],[assets.republic,'The Grand Army of the Republic Cosmetic Pack'],[assets.shadow,'The Shadow Collective Cosmetic Pack'],[assets.guns,'Five Exclusive Painted Weapons Themes']];

export function HomePage({ locale = 'en' }: { locale?: 'en'|'zh-hans' }) {
  const [active,setActive]=useState(0); const t=copy[locale]; const root=locale==='zh-hans'?'/zh-hans/games/starwars/zero-company':'/games/starwars/zero-company';
  return <main id="top">
    <SiteHeader locale={locale}/>
    <section className="hero" style={{backgroundImage:`url("${assets.hero}")`}}><div className="hero__shade"/><div className="hero__content"><img className="hero__logo" src={assets.logo} alt={t.about}/><h1 className="sr-only">{t.about}</h1><p>{t.description}</p><div className="hero__platforms"><span>{t.available}</span><b>⊞</b><b>EA app</b><b>△</b><b>◉</b><b>STEAM</b><b>EPIC</b></div><div className="hero__actions"><a className="button button--primary" href="#preorder">{t.preorder}</a><a className="button button--ghost" href="https://www.youtube.com/watch?v=AxAgeglgSeA">{t.trailer}</a></div></div></section>
    <section className="media-showcase section-dark"><div className="media-feature"><img src={mediaImages[active]} alt=""/><div className="media-feature__copy"><h2>{t.media[active][0]}</h2><p>{t.media[active][1]}</p><a className="button button--primary" href="#">{active===0||active===3?t.trailer:(locale==='zh-hans'?'了解更多':'Learn More')}</a></div></div><div className="media-tabs">{t.media.map((item,i)=><button key={item[0]} onClick={()=>setActive(i)} className={i===active?'active':''}><img src={mediaImages[i]} alt=""/><span>{item[0]}</span></button>)}</div></section>
    <section className="rewards" id="preorder"><div className="section-heading"><h2>{t.rewards}</h2><p>{t.rewardsBody}</p><a className="button button--primary" href="#">{t.preorder}</a></div><div className="reward-grid">{rewardCards.map((card,i)=><article key={card[1]}><img src={card[0]} alt=""/><h3>{card[1]}</h3><p>{i===0?'(Pre-order Only)':'(Deluxe Edition Only)'}</p></article>)}</div></section>
    <section className="features section-dark"><h2>{t.features}</h2><div className="feature-layout"><img src={assets.feature} alt=""/><div><span>01 / 05</span><h3>{locale==='zh-hans'?'在克隆人战争中领导最精明的干员':'Lead the Clone Wars’ Most Cunning Operatives'}</h3><p>{locale==='zh-hans'?'在以克隆人战争为背景的电影化原创故事中，指挥银河系最出色的干员执行战术行动与调查任务。':'Command the galaxy’s finest in tactical operations, investigations and other heart-pounding missions through a cinematic original story set in the Clone Wars era.'}</p><div className="progress"><i/><i/><i/><i/><i/></div></div></div></section>
    <section className="news-section"><h2>{t.news}</h2><div className="lead-news"><img src={assets.news} alt=""/><div><small>NEWS ARTICLE · JUNE 9, 2026</small><h3>{locale==='zh-hans'?'8月27日，率领零号连队走向胜利':'Lead Zero Company To Victory on August 27'}</h3><p>{locale==='zh-hans'?'认识零号连队，了解如何在战场内外指挥他们。':'Meet Zero Company and discover how to command them on and off the battlefield.'}</p><a className="text-link" href={`${root}/news/lead-zero-company-to-victory`}>{locale==='zh-hans'?'阅读全文':'Read article'} →</a></div></div><div className="latest-title"><h3>{t.latest}</h3><a href="#">{t.seeAll} →</a></div><div className="news-grid">{['Answering the Internet’s Biggest Questions about SWZC','Every Move Counts — Pre-Order Star Wars Zero Company™','Introducing Star Wars Zero Company'].map((x,i)=><article key={x}><img src={[assets.operators,assets.cta,assets.final][i]} alt=""/><small>NEWS ARTICLE</small><h3>{x}</h3><p>Learn more about Star Wars Zero Company and the people behind the mission.</p></article>)}</div></section>
    <section className="signup"><h5>{t.follow}</h5><div className="social-icons">f　𝕏　▶　◎　◖◗</div><h2>{t.signup}</h2><p>{t.signupBody}</p><form onSubmit={e=>e.preventDefault()}><label>Email<input type="email" placeholder="Email"/></label><label>{locale==='zh-hans'?'生日':'Birthday'}<input placeholder="dd/mm/yyyy"/></label><label>{locale==='zh-hans'?'居住国家/地区':'Country of residence'}<select><option>Hong Kong</option><option>United States</option></select></label><button className="button button--primary" type="submit">{locale==='zh-hans'?'注册':'Sign up'}</button></form></section>
    <section className="final-cta" style={{backgroundImage:`url("${assets.cta}")`}}><div><h2>{locale==='zh-hans'?'每一步都至关重要':'Every Move Counts in Star Wars Zero Company™'}</h2><p>{locale==='zh-hans'?'在以克隆人战争为背景的电影化原创故事中，指挥银河系最优秀的战士。':'Command the galaxy’s finest through a cinematic original story set in the Clone Wars era.'}</p><a className="button button--primary" href="#">{t.preorder}</a></div></section>
    <SiteFooter locale={locale}/>
  </main>;
}
