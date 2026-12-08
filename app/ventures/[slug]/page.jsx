import Link from 'next/link';
import {notFound} from 'next/navigation';
import {allVentures} from '../data';
import styles from '../Ventures.module.css';
export function generateStaticParams(){return allVentures.map(v=>({slug:v.slug}));}
export async function generateMetadata({params}){const {slug}=await params;const v=allVentures.find(x=>x.slug===slug);return {title:v?`${v.name} | Jamal V. Ogans, Sr.`:'Venture'};}
export default async function VentureDetail({params}){const {slug}=await params;const v=allVentures.find(x=>x.slug===slug);if(!v)notFound();return <div className={styles.page}><div className={styles.detail}><Link className={styles.back} href="/ventures">← All Ventures</Link><section className={styles.detailHero}><div className={styles.detailLogo}><img src={v.logo} alt={v.name}/></div><div><span className={styles.eyebrow}>Venture</span><h1>{v.name}</h1><div className={styles.rule}/><p>{v.description}</p></div></section><div className={styles.status}><span>Development status</span><strong>{v.status}</strong>{v.website&&<a href={v.website}>Visit website →</a>}</div><section className={styles.overview}><div><h2>Overview</h2>{v.overview.map((p,i)=><p key={i}>{p}</p>)}<h2>Mission</h2><p>{v.mission}</p></div>{v.image&&<img src={v.image} alt={v.name}/>}</section></div></div>}
