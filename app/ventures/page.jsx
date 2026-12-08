import Link from 'next/link';
import styles from './Ventures.module.css';
import {ventures} from './data';
export const metadata={title:'Ventures | Jamal V. Ogans, Sr.'};
export default function Ventures(){return <div className={styles.page}><section className={styles.subheader}><div><span className={styles.eyebrow}>Ventures</span><h1>Blue Eagle Labs</h1><div className={styles.rule}/></div><p>A portfolio of businesses, products, and platforms built to create lasting value and positive impact.</p></section><section className={styles.grid} aria-label="Ventures">{ventures.map(v=><Link key={v.slug} href={`/ventures/${v.slug}`} className={styles.card}><div className={styles.logo}><img src={v.logo} alt=""/></div><h2>{v.name}</h2><p>{v.description}</p><span className={styles.arrow} aria-hidden="true">→</span></Link>)}</section></div>}
