import { useState } from 'react';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import LovePortrait from './components/LovePortrait';
import shreyaPortrait from './assets/photos/IMG-20261219-WA0047.jpg';

export default function App(){
 const [open,setOpen]=useState(false);
 return <main className="new-app">
  {!open ? <section className="new-intro">
   <div className="new-kicker"><Sparkles size={13}/> A LITTLE SURPRISE FOR YOU <Sparkles size={13}/></div>
   <div className="new-heart">♥</div>
   <h1>7,200 ways to say<br/><em>I love you.</em></h1>
   <p>In different languages, in a thousand little ways…<br/>but every single one means <i>you</i>.</p>
   <figure className="original-photo-card">
    <span className="photo-tape" aria-hidden="true"/>
    <div className="photo-mat"><img src={shreyaPortrait} alt="Original photograph used to create the love-text portrait" /></div>
    <figcaption><span>the original</span><Heart size={13} fill="currentColor"/><span>before it became 7,200 little I love yous</span></figcaption>
   </figure>
   <div className="new-note"><Heart size={14} fill="currentColor"/> A tiny universe of love, made just for Bubu.</div>
   <button className="new-cta" onClick={()=>setOpen(true)}>See your little love portrait <ArrowRight size={16}/></button>
   <small className="new-hint">A photograph, made from 7,200 little love notes.</small>
  </section> : <LovePortrait defaultPhoto={shreyaPortrait} back={()=>setOpen(false)}/>}
  <footer className="new-footer">MADE WITH EVERY BIT OF MY HEART <span>♡</span> JUST FOR BUBU</footer>
 </main>
}