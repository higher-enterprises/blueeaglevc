import Link from 'next/link';
import styles from './Insights.module.css';
import { articles, placeholder } from './data';
export const metadata = {title:'Insights | Jamal V. Ogans, Sr.'};
export default function Insights(){
 const [featured,...others]=articles;
 return <main className={styles.page}>
 <section className={styles.banner}><div className={styles.bannerInner}><span className={styles.eyebrow}>Insights</span><h1>Academic Projects<br/>and Research Papers.</h1><div className={styles.rule}/><p>Case studies, applied projects, and research reflections<br className={styles.desktopBreak}/> exploring technology, data, and business through a practical lens.</p></div></section>
 <div className={styles.content}>
 <article className={styles.featured}><Link href={`/insights/${featured.slug}`} className={styles.featureImage}><img src={`/images/${featured.image}.webp`} alt="AI processor"/></Link><div className={styles.featureCopy}><span className={styles.label}>Featured</span><h2>{featured.title}</h2><p>{placeholder} Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p><Link className={styles.button} href={`/insights/${featured.slug}`}>Read Article <span aria-hidden="true">→</span></Link></div></article>
 <section className={styles.grid} aria-label="More insights">{others.map(item=><article className={styles.card} key={item.slug}><Link href={`/insights/${item.slug}`} className={styles.cardImage}><img src={`/images/${item.image}.webp`} alt=""/></Link><div className={styles.cardCopy}><span className={styles.label}>{item.category}</span><h2><Link href={`/insights/${item.slug}`}>{item.title}</Link></h2><p>{placeholder.split(', sed')[0]}, sed do eiusmod tempor.</p><Link className={styles.read} href={`/insights/${item.slug}`}>Read Article <span aria-hidden="true">→</span></Link></div></article>)}</section>
 </div></main>;
}
