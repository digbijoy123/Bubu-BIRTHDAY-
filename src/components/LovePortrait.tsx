import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Heart } from 'lucide-react';
import './LovePortrait.css';

type Phrase = { language: string; text: string };
const phrases: Phrase[] = [
  {language:'English',text:'I love you so much, Bubu'},{language:'Hindi',text:'मैं तुमसे बहुत प्यार करता हूँ, बुबू'},
  {language:'Assamese',text:'মই তোমাক বহুত ভাল পাওঁ, বুবু'},{language:'Bengali',text:'আমি তোমাকে খুব ভালোবাসি, বুবু'},
  {language:'Spanish',text:'Te quiero muchísimo, Bubu'},{language:'French',text:'Je t’aime tellement, Bubu'},
  {language:'Italian',text:'Ti amo tantissimo, Bubu'},{language:'Portuguese',text:'Eu te amo muito, Bubu'},
  {language:'German',text:'Ich liebe dich so sehr, Bubu'},{language:'Dutch',text:'Ik hou zoveel van je, Bubu'},
  {language:'Swedish',text:'Jag älskar dig så mycket, Bubu'},{language:'Norwegian',text:'Jeg elsker deg så høyt, Bubu'},
  {language:'Danish',text:'Jeg elsker dig så højt, Bubu'},{language:'Finnish',text:'Rakastan sinua todella paljon, Bubu'},
  {language:'Polish',text:'Kocham cię bardzo, Bubu'},{language:'Czech',text:'Moc tě miluji, Bubu'},
  {language:'Greek',text:'Σ’ αγαπώ πάρα πολύ, Bubu'},{language:'Russian',text:'Я очень тебя люблю, Бубу'},
  {language:'Ukrainian',text:'Я дуже тебе кохаю, Бубу'},{language:'Turkish',text:'Seni çok seviyorum, Bubu'},
  {language:'Arabic',text:'أحبك كثيراً يا بوبو'},{language:'Persian',text:'خیلی دوستت دارم، بوبو'},
  {language:'Urdu',text:'میں تم سے بہت محبت کرتا ہوں، بوبو'},{language:'Chinese',text:'我真的非常爱你，Bubu'},
  {language:'Japanese',text:'大好きだよ、ブブ'},{language:'Korean',text:'정말 많이 사랑해, 부부'},
  {language:'Thai',text:'รักเธอมาก ๆ นะ บูบู'},{language:'Vietnamese',text:'Anh yêu em nhiều lắm, Bubu'},
  {language:'Indonesian',text:'Aku sayang kamu banget, Bubu'},{language:'Malay',text:'Saya sangat sayangkan awak, Bubu'},
  {language:'Filipino',text:'Mahal na mahal kita, Bubu'},{language:'Swahili',text:'Nakupenda sana, Bubu'},
  {language:'Zulu',text:'Ngikuthanda kakhulu, Bubu'},{language:'Afrikaans',text:'Ek is baie lief vir jou, Bubu'},
  {language:'Romanian',text:'Te iubesc foarte mult, Bubu'},{language:'Hungarian',text:'Nagyon szeretlek, Bubu'},
  {language:'Hebrew',text:'אני אוהב אותך כל כך, בובו'},{language:'Irish',text:'Tá grá mór agam duit, Bubu'},
  {language:'Welsh',text:'Dw i’n dy garu di’n fawr, Bubu'},{language:'Latin',text:'Te valde amo, Bubu'},
  {language:'Nepali',text:'म तिमीलाई धेरै माया गर्छु, बुबु'},{language:'Tamil',text:'நான் உன்னை மிகவும் நேசிக்கிறேன், புபு'},
  {language:'Telugu',text:'నేను నిన్ను చాలా ప్రేమిస్తున్నాను, బుబు'},{language:'Kannada',text:'ನಾನು ನಿನ್ನನ್ನು ತುಂಬಾ ಪ್ರೀತಿಸುತ್ತೇನೆ, ಬುಬು'},
  {language:'Malayalam',text:'ഞാൻ നിന്നെ ഒരുപാട് സ്നേഹിക്കുന്നു, ബുബു'},{language:'Marathi',text:'माझं तुझ्यावर खूप प्रेम आहे, बुबू'},
  {language:'Gujarati',text:'હું તને ખૂબ પ્રેમ કરું છું, બૂબુ'},{language:'Punjabi',text:'ਮੈਂ ਤੈਨੂੰ ਬਹੁਤ ਪਿਆਰ ਕਰਦਾ ਹਾਂ, ਬੁਬੂ'},
  {language:'Odia',text:'ମୁଁ ତୁମକୁ ବହୁତ ଭଲ ପାଏ, ବୁବୁ'},{language:'Burmese',text:'မင်းကိုအရမ်းချစ်တယ် ဘူဘူ'},
  {language:'Mongolian',text:'Би чамд маш их хайртай, Бубу'},{language:'Armenian',text:'Ես քեզ շատ եմ սիրում, Բուբու'},
  {language:'Georgian',text:'ძალიან მიყვარხარ, ბუბუ'},{language:'Croatian',text:'Jako te volim, Bubu'},
  {language:'Serbian',text:'Много те волим, Бубу'},{language:'Slovak',text:'Veľmi ťa ľúbim, Bubu'},
  {language:'Bulgarian',text:'Обичам те много, Бубу'},{language:'Albanian',text:'Të dua shumë, Bubu'},
  {language:'Icelandic',text:'Ég elska þig svo mikið, Bubu'},{language:'Catalan',text:'T’estimo moltíssim, Bubu'},
  {language:'Basque',text:'Asko maite zaitut, Bubu'},{language:'Esperanto',text:'Mi amas vin tre multe, Bubu'},
  {language:'Haitian Creole',text:'Mwen renmen ou anpil, Bubu'},{language:'Yoruba',text:'Mo nífẹ̀ẹ́ rẹ gan-an, Bubu'},
  {language:'Amharic',text:'በጣም እወድሻለሁ፣ ቡቡ'},{language:'Somali',text:'Aad baan kuu jeclahay, Bubu'},
  {language:'Hausa',text:'Ina son ki sosai, Bubu'},{language:'Shona',text:'Ndinokuda zvikuru, Bubu'},
  {language:'Maori',text:'Aroha nui ahau ki a koe, Bubu'},{language:'Hawaiian',text:'Aloha nui loa iā ʻoe, Bubu'},
  {language:'Samoan',text:'Ou te alofa tele ia te oe, Bubu'},{language:'Fijian',text:'Au lomani iko vakalevu, Bubu'}
];

type Particle = { x:number; y:number; sx:number; sy:number; phrase:Phrase; size:number; tone:number };
const COUNT = 7200;
function seeded(index:number) { const v=Math.sin(index*127.1+311.7)*43758.5453; return v-Math.floor(v); }
function makeParticles():Particle[] {
  // A regular portrait-shaped sampling grid: each of the 7,200 placements
  // represents a small part of the actual photograph instead of a random point.
  return Array.from({length:COUNT},(_,i)=>{
    const col=i%60,row=Math.floor(i/60);
    const jitterX=(seeded(i+COUNT*2)-.5)*.42,jitterY=(seeded(i+COUNT*3)-.5)*.42;
    return {x:Math.max(0,Math.min(1,(col+.5+jitterX)/60)),y:Math.max(0,Math.min(1,(row+.5+jitterY)/120)),sx:(seeded(i+COUNT*4)-.5)*1.7,sy:(seeded(i+COUNT*5)-.5)*1.7,phrase:phrases[i%phrases.length],size:3,tone:seeded(i+COUNT*6)};
  });
}
function startAmbientMusic():{stop:()=>void}|null {
  const AudioCtor=window.AudioContext||(window as typeof window&{webkitAudioContext?:typeof AudioContext}).webkitAudioContext;
  if(!AudioCtor)return null;
  const ctx=new AudioCtor(),master=ctx.createGain();master.gain.value=.035;master.connect(ctx.destination);
  const notes=[261.63,329.63,392,493.88,392,329.63];let step=0;
  const play=()=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.value=notes[step++%notes.length];gain.gain.setValueAtTime(0,ctx.currentTime);gain.gain.linearRampToValueAtTime(.7,ctx.currentTime+.35);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+2.4);osc.connect(gain);gain.connect(master);osc.start();osc.stop(ctx.currentTime+2.5)};
  play();const timer=window.setInterval(play,1500);
  return{stop:()=>{window.clearInterval(timer);master.gain.setTargetAtTime(0,ctx.currentTime,.12);window.setTimeout(()=>void ctx.close(),500)}};
}

export default function LovePortrait({defaultPhoto,back}:{defaultPhoto:string;back:()=>void}) {
 const canvasRef=useRef<HTMLCanvasElement>(null),imageRef=useRef<HTMLImageElement|null>(null);
 const particles=useMemo(makeParticles,[]);
 const [ready,setReady]=useState(false),[selected,setSelected]=useState<Phrase>(phrases[0]);
 useEffect(()=>{const img=new Image();img.onload=()=>{imageRef.current=img;setReady(true)};img.onerror=()=>setReady(false);img.src=defaultPhoto},[defaultPhoto]);
 useEffect(()=>{
  const canvas=canvasRef.current;if(!canvas||!ready||!imageRef.current)return;
  const ctx=canvas.getContext('2d');if(!ctx)return;
  const img=imageRef.current;const sample=document.createElement('canvas');sample.width=120;sample.height=214;
  const sctx=sample.getContext('2d',{willReadFrequently:true});if(!sctx)return;
  const sampleScale=Math.min(120/img.width,214/img.height),sw=img.width*sampleScale,sh=img.height*sampleScale;
  sctx.fillStyle='#08070b';sctx.fillRect(0,0,120,214);sctx.drawImage(img,(120-sw)/2,(214-sh)/2,sw,sh);
  const pixels=sctx.getImageData(0,0,120,214).data;let frame=0,raf=0;
  const render=()=>{
   const rect=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,1.5),w=Math.max(1,rect.width),h=Math.max(1,rect.height);
   if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#08070b';ctx.fillRect(0,0,w,h);
   const scale=Math.min(w*.96/img.width,h*.96/img.height),iw=img.width*scale,ih=img.height*scale,ix=(w-iw)/2,iy=(h-ih)/2;
   const amount=Math.min(1,frame/95),cellW=iw/60,cellH=ih/120;
   // A very faint photo underprint preserves fine facial detail; the text mosaic
   // carries the portrait's actual light and shadow structure.
   ctx.globalAlpha=.10;ctx.drawImage(img,ix,iy,iw,ih);ctx.globalAlpha=1;
   for(let i=0;i<particles.length;i++){
    const p=particles[i],px=Math.min(119,Math.max(0,Math.floor(p.x*120))),py=Math.min(213,Math.max(0,Math.floor(p.y*214))),n=(py*120+px)*4;
    const lum=(pixels[n]*.2126+pixels[n+1]*.7152+pixels[n+2]*.0722)/255;
    const tx=ix+p.x*iw,ty=iy+p.y*ih,x=p.sx*(1-amount)*w+tx,y=p.sy*(1-amount)*h+ty;
    const token=p.phrase.text.trim().split(/\\s+/).slice(0,2).join(' ');
    const left=ix+Math.floor(i%60)*cellW,top=iy+Math.floor(i/60)*cellH;
    ctx.save();ctx.beginPath();ctx.rect(left,top,cellW,cellH);ctx.clip();
    ctx.globalAlpha=.92;
    ctx.fillStyle=lum>.68?'#552235':lum>.38?'#c45d7a':'#ffe0e8';
    ctx.font='3.1px "DM Sans",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(token,x,y,cellW*1.5);ctx.restore();
   }
   ctx.globalAlpha=1;frame++;if(frame<95)raf=requestAnimationFrame(render);
  };
  render();return()=>cancelAnimationFrame(raf);
 },[ready,particles]);
 const inspect=(event:React.MouseEvent<HTMLCanvasElement>)=>{
  const rect=event.currentTarget.getBoundingClientRect(),scale=Math.min(rect.width*.96/imageRef.current!.width,rect.height*.96/imageRef.current!.height),iw=imageRef.current!.width*scale,ih=imageRef.current!.height*scale,ix=(rect.width-iw)/2,iy=(rect.height-ih)/2;
  const x=Math.max(0,Math.min(1,(event.clientX-rect.left-ix)/iw)),y=Math.max(0,Math.min(1,(event.clientY-rect.top-iy)/ih));
  let nearest=particles[0],distance=Infinity;for(const p of particles){const d=(p.x-x)**2+(p.y-y)**2;if(d<distance){distance=d;nearest=p}}setSelected(nearest.phrase);
 };
 return <section className="love-portrait">
  <button className="portrait-back" onClick={back}><ArrowLeft size={15}/> Back</button>
  <div className="portrait-heading"><span>✦ 7,200 LITTLE LOVE NOTES ✦</span><h2>Every word is <em>for you.</em></h2><p>One photograph, made of a thousand ways to say I love you.</p></div>
  <div className="portrait-frame">{ready?<canvas ref={canvasRef} onClick={inspect} aria-label="Shreya's portrait formed from 7200 multilingual love phrases"/>:<div className="portrait-loading"><Heart fill="currentColor"/> Gathering every little I love you…</div>}</div>
  <div className="portrait-translation"><Heart size={15} fill="currentColor"/><span><b>{selected.language}</b> · {selected.text}</span></div>
  <p className="portrait-footnote">7,200 little phrases. 72 language variations. One person who means the world.</p>
  <p className="portrait-final">“If I had every language, I’d still find a new way to love you.”</p>
 </section>;
}