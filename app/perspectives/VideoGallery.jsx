'use client';
import {useState} from 'react';
import {videos} from './videos';
import styles from './Perspectives.module.css';
function PlayIcon(){return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 5l12 7-12 7V5z" fill="currentColor"/></svg>}
export default function VideoGallery(){
 const [selected,setSelected]=useState(0);
 const video=videos[selected];
 if(!video)return null;
 return <><div className={styles.player} key={video.id}>
 {video.src ? (video.type==='mp4' ? <video controls playsInline preload="metadata" poster={video.thumbnail||undefined} src={video.src}/> : <iframe src={video.src} title={video.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>) : <div className={styles.placeholder}>{video.thumbnail&&<img src={video.thumbnail} alt=""/>}<div className={styles.placeholderText}><span className={styles.play}><PlayIcon/></span><span>COMING SOON</span><small>Video project in development</small></div></div>}
 </div><div className={styles.details} aria-live="polite"><span className={styles.label}>{video.category}</span><h2>{video.title}</h2><p>{video.description}</p></div><div className={styles.grid} aria-label="Choose a video">{videos.map((item,i)=><button type="button" key={item.id} className={`${styles.card} ${selected===i?styles.active:''}`} aria-pressed={selected===i} onClick={()=>setSelected(i)}><span className={styles.thumb}>{item.thumbnail&&<img src={item.thumbnail} alt=""/>}<span className={styles.thumbPlay}><PlayIcon/></span><span className={styles.number}>{String(i+1).padStart(2,'0')}</span></span><span className={styles.cardTitle}>{item.title}</span><span className={styles.status}>{item.src?'Watch video':'Coming Soon'}</span></button>)}</div></>;
}
