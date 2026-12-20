import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { ArrowLeft, Download, Heart, Music2, Pause, Upload, ZoomIn, ZoomOut } from 'lucide-react';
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
  return Array.from({length:COUNT},(_,i)=>({x:seeded(i+1),y:seeded(i+COUNT+1),sx:(seeded(i+COUNT*2)-.5)*1.7,sy:(seeded(i+COUNT*3)-.5)*1.7,phrase:phrases[i%phrases.length],size:6.2+seeded(i+COUNT*4)*2.1,tone:seeded(i+COUNT*5)}));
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

export default function LovePortrait({defaultPhoto,back}:{defaultPhoto?:string;back:()=>void}) {
  const canvasRef=useRef<HTMLCanvasElement>(null),imageRef=useRef<HTMLImageElement|null>(null);
  const particles=useMemo(makeParticles,[]);
  const [photo,setPhoto]=useState(defaultPhoto||''),[ready,setReady]=useState(false);
  const [zoom,setZoom]=useState(1),[selected,setSelected]=useState<Phrase>(phrases[0]),[musicOn,setMusicOn]=useState(false);
  const musicRef=useRef<{stop:()=>void}|null>(null);
  useEffect(()=>{if(defaultPhoto&&!photo)setPhoto(defaultPhoto)},[defaultPhoto,photo]);
  useEffect(()=>{if(!photo){imageRef.current=null;setReady(false);return}const img=new Image();img.onload=()=>{imageRef.current=img;setReady(true)};img.onerror=()=>setReady(false);img.src=photo},[photo]);
  useEffect(()=>{
    const canvas=canvasRef.current;if(!canvas||!ready||!imageRef.current)return;
    const ctx=canvas.getContext('2d');if(!ctx)return;
    let frame=0,raf=0;const img=imageRef.current;
    const sample=document.createElement('canvas');sample.width=120;sample.height=120;
    const sctx=sample.getContext('2d',{willReadFrequently:true});if(!sctx)return;
    sctx.fillStyle='#000';sctx.fillRect(0,0,120,120);const sampleScale=Math.min(120/img.width,120/img.height),sampleW=img.width*sampleScale,sampleH=img.height*sampleScale;sctx.drawImage(img,(120-sampleW)/2,(120-sampleH)/2,sampleW,sampleH);
    const pixels=sctx.getImageData(0,0,120,120).data;
    const render=()=>{
      const rect=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
      const width=Math.max(1,rect.width),height=Math.max(1,rect.height);
      if(canvas.width!==Math.round(width*dpr)||canvas.height!==Math.round(height*dpr)){canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr)}
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#08070b';ctx.fillRect(0,0,width,height);
      const side=Math.min(width,height)*.88,ox=(width-side)/2,oy=(height-side)/2;
      const scale=Math.min(side/img.width,side/img.height),iw=img.width*scale,ih=img.height*scale,ix=ox+(side-iw)/2,iy=oy+(side-ih)/2;
      const amount=Math.min(1,frame/60);
      particles.forEach(p=>{
        const px=Math.min(119,Math.max(0,Math.floor(p.x*120))),py=Math.min(119,Math.max(0,Math.floor(p.y*120))),n=(py*120+px)*4;
        const lum=(pixels[n]*.2126+pixels[n+1]*.7152+pixels[n+2]*.0722)/255;
        const tx=ix+p.x*iw,ty=iy+p.y*ih,x=p.sx*(1-amount)*side+tx,y=p.sy*(1-amount)*side+ty;
        ctx.globalAlpha=.28+lum*.72;ctx.fillStyle=lum>.72?'#fff1e9':lum>.4?'#f1a0b2':p.tone>.55?'#d84b69':'#a72e4d';
        ctx.font=String(p.size)+'px "DM Sans", sans-serif';ctx.fillText(p.phrase.text,x,y);
      });
      ctx.globalAlpha=1;frame++;if(frame<60)raf=requestAnimationFrame(render);
    };
    render();return()=>cancelAnimationFrame(raf);
  },[ready,particles]);
  useEffect(()=>()=>{musicRef.current?.stop()},[]);
  const upload=(file?:File)=>{if(file)setPhoto(URL.createObjectURL(file))};
  const inspectPhrase=(event:MouseEvent<HTMLCanvasElement>)=>{const rect=event.currentTarget.getBoundingClientRect(),side=Math.min(rect.width,rect.height)*.88,ox=(rect.width-side)/2,oy=(rect.height-side)/2;const x=Math.max(0,Math.min(1,(event.clientX-rect.left-ox)/side)),y=Math.max(0,Math.min(1,(event.clientY-rect.top-oy)/side));let nearest=particles[0],distance=Infinity;for(const p of particles){const d=(p.x-x)*(p.x-x)+(p.y-y)*(p.y-y);if(d<distance){distance=d;nearest=p}}setSelected(nearest.phrase)};
  const toggleMusic=()=>{if(musicOn){musicRef.current?.stop();musicRef.current=null;setMusicOn(false)}else{musicRef.current=startAmbientMusic();setMusicOn(!!musicRef.current)}};
  const download=()=>{const canvas=canvasRef.current;if(!canvas)return;const link=document.createElement('a');link.download='7200-ways-to-love-bubu.png';link.href=canvas.toDataURL('image/png');link.click()};
  return <section className="love-portrait">
    <button className="portrait-back" onClick={back}><ArrowLeft size={15}/> Back to the island</button>
    <div className="portrait-heading"><span>✦ A LOVE LETTER WRITTEN IN 72 LANGUAGES ✦</span><h2>7,200 ways to say <em>I love you.</em></h2><p>And every little word leads back to you, Bubu.</p></div>
    <div className="portrait-frame">{photo?<canvas ref={canvasRef} onClick={inspectPhrase} style={{transform:'scale('+zoom+')'}} aria-label="Portrait built from 7200 multilingual love phrases. Tap the text to inspect a language."/>:<label className="portrait-upload"><Upload size={28}/><strong>Choose Bubu’s photograph</strong><small>Use a clear, front-facing portrait for the best result.</small><input type="file" accept="image/*" onChange={e=>upload(e.target.files?.[0])}/></label>}</div>
    <div className="portrait-actions">
      <label className="portrait-control"><Upload size={15}/> Change photo<input type="file" accept="image/*" onChange={e=>upload(e.target.files?.[0])}/></label>
      <button className="portrait-control" onClick={()=>setZoom(v=>Math.max(1,v-.15))}><ZoomOut size={15}/> Zoom out</button>
      <button className="portrait-control" onClick={()=>setZoom(v=>Math.min(1.9,v+.15))}><ZoomIn size={15}/> Zoom in</button>
      <button className="portrait-control" onClick={toggleMusic}>{musicOn?'Ⅱ':<Music2 size={15}/>} {musicOn?'Pause music':'Play music'}</button>
      <button className="portrait-control" onClick={download}><Download size={15}/> Save artwork</button>
    </div>
    <div className="portrait-zoom"><span>DETAIL</span><input type="range" min="1" max="1.9" step=".05" value={zoom} onChange={e=>setZoom(Number(e.target.value))}/><span>{Math.round(zoom*100)}%</span></div>
    <div className="portrait-translation"><Heart size={15} fill="currentColor"/><span><b>{selected.language}</b> · {selected.text}</span></div>
    <p className="portrait-footnote">7,200 individual text placements · 72 language variants · made to bring one photograph to life.</p>
    <p className="portrait-final">“No language has enough words for what you mean to me.”</p>
  </section>;
}
