import {notFound} from 'next/navigation';
import Link from 'next/link';
import {insights,ventures} from '../../../components/content';
export function generateStaticParams(){return [...insights.map(i=>({section:'insights',slug:i.slug})),...ventures.map(i=>({section:'ventures',slug:i.slug}))];}
export default async function Detail({params}){const {section,slug}=await params;const item=(section==='insights'?insights:section==='ventures'?ventures:[]).find(i=>i.slug===slug);if(!item)notFound();return <article className="inner wrap"><Link className="textlink" href={'/'+section}>← Back to {section}</Link><h1>{item.title}</h1><p>{item.description}</p><img className="detail-image" src={'/images/'+item.image+'.webp'} alt={item.title}/><p>Full project materials will be added here.</p></article>}
