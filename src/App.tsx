import { useState } from 'react';
import { ArrowUpRight, Heart, ImagePlus } from 'lucide-react';
import LovePortrait from './components/LovePortrait';

export default function App(){
 const [open,setOpen]=useState(false);
 return <main className="new-app">
  <header className="new-top"><span>♥</span> A LITTLE UNIVERSE FOR BUBU <small>MADE WITH EVERY BIT OF MY HEART</small></header>
  {!open ? <section className="new-intro">
   <div className="new-kicker">✦ A SMALL SURPRISE FOR YOU ✦</div>
   <div className="new-heart">♥</div>
   <h1>Some feelings are<br/><em>too big for words.</em></h1>
   <p>So I borrowed a few thousand of them from around the world.<br/>And somehow, they all say the same thing.</p>
   <div className="new-divider">FOR MY BUBU <Heart size={13} fill="currentColor"/> ONLY YOU</div>
   <button className="new-cta" onClick={()=>setOpen(true)}>Discover your surprise <ArrowUpRight size={16}/></button>
   <small className="new-hint">A portrait made from thousands of little love notes.</small>
  </section> : <LovePortrait back={()=>setOpen(false)}/>}
  <footer className="new-footer">MADE WITH LOVE, NOT A TEMPLATE <span>♡</span> JUST FOR BUBU</footer>
 </main>
}