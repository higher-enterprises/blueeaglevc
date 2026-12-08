'use client';
import {useRef} from 'react';
import Link from 'next/link';
import {insights} from './content';

export default function Carousel(){
  const ref=useRef(null);
  function move(direction){
    const track=ref.current;
    if(!track)return;
    const card=track.firstElementChild;
    track.scrollBy({left:direction*((card?.getBoundingClientRect().width || 280)+18),behavior:'smooth'});
  }
  return <div className="wrap academic-rail" style={{position:'relative',zIndex:2}}>
    <style>{`
      .academic .academic-rail .academic-rail-track{display:flex;flex-direction:row;flex-wrap:nowrap;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:6px 0 14px;}
      .academic-rail-track::-webkit-scrollbar{display:none}
      .academic .academic-rail .academic-rail-card{display:block;flex:0 0 calc((100% - 54px)/4);min-width:0;overflow:hidden;scroll-snap-align:start;border-radius:18px;padding:6px;background:#fff;box-shadow:0 2px 5px #0002;}
      .academic .academic-rail .academic-rail-card img{display:block;width:100%;height:auto;aspect-ratio:1.18;object-fit:cover;border-radius:14px;filter:grayscale(1);}
      .academic-rail-card>div{padding:12px 10px;min-height:100px;}
      .academic-rail-card strong{display:block;text-transform:uppercase;font-size:15px;line-height:1.15;}
      .academic-rail-card small{display:block;margin-top:8px;font-size:13px;line-height:1.45;}
      .academic-rail-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:3;border:0;background:white;border-radius:50%;width:34px;height:34px;box-shadow:0 1px 5px #0003;font-size:26px;cursor:pointer;line-height:1;}
      .academic-rail-prev{left:0}.academic-rail-next{right:0}
      @media(max-width:850px){.academic .academic-rail .academic-rail-card{flex-basis:calc((100% - 18px)/2)}}
      @media(max-width:600px){.academic .academic-rail .academic-rail-card{flex-basis:75%}}
    `}</style>
    <button type="button" className="academic-rail-arrow academic-rail-prev" aria-label="Previous insights" onClick={()=>move(-1)}>‹</button>
    <div className="academic-rail-track" ref={ref}>
      {insights.map(i=><Link className="academic-rail-card" href={'/insights/'+i.slug} key={i.slug}><img src={'/images/'+i.image+'.webp'} alt=""/><div><strong>{i.title}</strong><small>{i.description}</small></div></Link>)}
    </div>
    <button type="button" className="academic-rail-arrow academic-rail-next" aria-label="Next insights" onClick={()=>move(1)}>›</button>
  </div>;
}
