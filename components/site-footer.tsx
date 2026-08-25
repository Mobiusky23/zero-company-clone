import { LanguageSelect } from './language-select';

const marks = [
  ['https://drop-assets.ea.com/images/2H2mfdlK701fZAgcrrS4c9/c49d8c949d5a3ba22f4dbe1fd3c8a5fa/bit-reactor-logo-b-w-alternate.svg', 'Bit Reactor'],
  ['https://drop-assets.ea.com/images/8YHkXLyAprUEep0AwryXa/f9c13f81f7f4d5067c9df0ed20f760a0/star-wars-2__1_.svg', 'Star Wars'],
  ['https://drop-assets.ea.com/images/i1XBRrbTLisQq0DcX11MD/5dd713de588bcc95cb4503abe183c216/zerocompany-primary-logo-white.png?im=Resize=(600)&q=85', 'Zero Company'],
  ['https://drop-assets.ea.com/images/5WEbzggiWrdevakiP3ebsK/1daa36312fb13a2e4212b15bd0692bf4/lucas-film-games-logo-white.svg', 'Lucasfilm Games'],
] as const;

export function SiteFooter({ locale = 'en' }: { locale?: 'en' | 'zh-hans' }) {
  const zh = locale === 'zh-hans';
  const root = zh ? '/zh-hans/games/starwars/zero-company' : '/games/starwars/zero-company';
  return (
    <footer className="site-footer">
      <div className="social-row">
        <span>{zh ? '关注我们' : 'Follow us'}</span>
        <div><a href="#">f</a><a href="#">𝕏</a><a href="#">▶</a><a href="#">◎</a><a href="#">◖◗</a></div>
      </div>
      <div className="footer-tools">
        <label>{zh ? '语言' : 'Language'}<LanguageSelect locale={locale}/></label>
        <a href="#top">{zh ? '返回顶部' : 'Back to top'} ↑</a>
      </div>
      <div className="footer-marks"><span className="ea-round">EA</span>{marks.map(([src, alt]) => <img key={alt} src={src} alt={alt} />)}</div>
      <div className="footer-links">
        <nav><a href={root}>{zh ? '主页' : 'Home'}</a><a href={`${root}/buy`}>{zh ? '预购' : 'Pre-Order'}</a><a href={`${root}/news`}>{zh ? '新闻' : 'News'}</a><a href="#">EA app for Windows</a><a href="#">Strategy Games</a><a href="#">Sci-Fi Games</a></nav>
        <p>{zh ? '适用条款和限制。STAR WARS © & TM 2026 Lucasfilm Ltd. 保留所有权利。' : 'Conditions and restrictions apply. STAR WARS © & TM 2026 Lucasfilm Ltd. All rights reserved.'}</p>
      </div>
      <div className="legal"><span>© 2026 Electronic Arts Inc.</span><nav><a href="#">Help</a><a href="#">Legal &amp; Privacy</a><a href="#">Refunds</a><a href="#">Online Service Updates</a></nav></div>
    </footer>
  );
}
