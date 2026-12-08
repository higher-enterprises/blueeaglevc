import Link from 'next/link';
import {notFound} from 'next/navigation';
import {articles,placeholder} from '../data';
import styles from '../Insights.module.css';
export function generateStaticParams(){return articles.map(({slug})=>({slug}));}
export async function generateMetadata({params}){const {slug}=await params;const item=articles.find(a=>a.slug===slug);return {title:item?`${item.title} | Jamal V. Ogans, Sr.`:'Insights'};}
export default async function Article({params}){const {slug}=await params;const item=articles.find(a=>a.slug===slug);if(!item)notFound();return <main className={styles.page}><section className={styles.banner}><div className={styles.bannerInner}><span className={styles.eyebrow}>Insights</span><h1>{item.title}</h1><div className={styles.rule}/></div></section><article className={styles.article}><Link className={styles.read} href="/insights">← All Insights</Link><img src={`/images/${item.image}.webp`} alt=""/><p>{placeholder}</p><p>{placeholder}</p></article></main>}
