import './globals.css';
import './portfolio-hero.css';
import './portfolio-footer.css';
import PortfolioHeader from '../components/PortfolioHeader';
import Link from 'next/link';
export const metadata={title:'Jamal V. Ogans | Venture Builder',description:'Building people, ventures, and solutions.'};
const links=['About','Experience','Insights','Ventures','Community','Perspectives','Contact'];
export default function Layout({children}){return <html lang="en"><body><div className="announcement"/><PortfolioHeader/><main>{children}</main><footer className="portfolio-footer"><Link href="/" className="portfolio-footer-logo" aria-label="Home"><img src="/images/blue-eagle-brand.webp" alt="Blue Eagle"/></Link><nav aria-label="Footer navigation">{links.map(x=><Link key={x} href={'/'+x.toLowerCase()}>{x}</Link>)}</nav><p className="portfolio-copyright">© {new Date().getFullYear()} Jamal V. Ogans, Sr. All rights reserved.</p></footer></body></html>}
