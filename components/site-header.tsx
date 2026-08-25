const logo =
  'https://drop-assets.ea.com/images/i1XBRrbTLisQq0DcX11MD/5dd713de588bcc95cb4503abe183c216/zerocompany-primary-logo-white.png?im=Resize=(600)&q=85';

export function SiteHeader({ locale = 'en' }: { locale?: 'en' | 'zh-hans' }) {
  const zh = locale === 'zh-hans';
  const root = zh ? '/zh-hans/games/starwars/zero-company' : '/games/starwars/zero-company';
  return (
    <>
      <div className="ea-bar">
        <span>Electronic Arts</span>
        <button aria-label={zh ? '账户' : 'Account'}>♙</button>
      </div>
      <nav className="game-nav" aria-label="Main">
        <a href={root} className="game-nav__brand"><img src={logo} alt="Star Wars Zero Company" /></a>
        <div className="game-nav__links">
          <button>{zh ? '简介' : 'About'}⌄</button>
          <a href={`${root}/news`}>{zh ? '消息' : 'News'}</a>
        </div>
        <a className="button button--primary game-nav__cta" href={`${root}/buy`}>
          {zh ? '立即预购' : 'Pre-order Today'} <span>›</span>
        </a>
      </nav>
    </>
  );
}
