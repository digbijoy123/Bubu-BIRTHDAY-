import { useEffect, useMemo, useRef, useState, useRef, type MouseEvent, type TouchEvent } from 'react';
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

type Particle = { x:number; y:number; phrase:Phrase };
const COUNT=7200,COLS=60,ROWS=120;
const seeded=(i:number)=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
function makeParticles():Particle[]{
 return Array.from({length:COUNT},(_,i)=>{
  const col=i%COLS,row=Math.floor(i/COLS);
  return{x:(col+.5+(seeded(i+COUNT)-.5)*.24)/COLS,y:(row+.5+(seeded(i+COUNT*2)-.5)*.24)/ROWS,phrase:phrases[i%phrases.length]};
 });
}
function drawPortrait(canvas:HTMLCanvasElement,img:HTMLImageElement,particles:Particle[]){
 const width=720,height=1440;canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)return;
 ctx.fillStyle='#09070b';ctx.fillRect(0,0,width,height);
 const sample=document.createElement('canvas');sample.width=COLS;sample.height=ROWS;
 const sctx=sample.getContext('2d',{willReadFrequently:true});if(!sctx)return;
 const scale=Math.max(COLS/img.width,ROWS/img.height),sw=img.width*scale,sh=img.height*scale;
 sctx.fillStyle='#09070b';sctx.fillRect(0,0,COLS,ROWS);
 sctx.drawImage(img,(COLS-sw)/2,(ROWS-sh)/2,sw,sh);
 const pixels=sctx.getImageData(0,0,COLS,ROWS).data;
 ctx.textAlign='center';ctx.textBaseline='middle';
 for(let i=0;i<particles.length;i++){
  const p=particles[i],col=i%COLS,row=Math.floor(i/COLS),k=(row*COLS+col)*4;
  const lum=(pixels[k]*.2126+pixels[k+1]*.7152+pixels[k+2]*.0722)/255;
  const chars=Array.from(p.phrase.text.replace(/\s/g,''));
  const ch=chars[Math.floor(seeded(i+COUNT*3)*chars.length)]||'·';
  const x=(col+.5)*width/COLS,y=(row+.5)*height/ROWS;
  ctx.fillStyle=lum>.72?'#fff0f4':lum>.48?'#e58aa5':lum>.25?'#a84968':'#512034';
  ctx.globalAlpha=.28+lum*.72;
  ctx.font=Math.max(8,Math.round(8+lum*3))+'px "DM Sans",sans-serif';
  ctx.fillText(ch,x,y);
 }
 ctx.globalAlpha=1;
}
export default function LovePortrait({defaultPhoto,back}:{defaultPhoto:string;back:()=>void}){
 const canvasRef=useRef<HTMLCanvasElement>(null),imageRef=useRef<HTMLImageElement|null>(null);
 const [zoom,setZoom]=useState(1),pinchStart=useRef<{distance:number;zoom:number}|null>(null);
 const particles=useMemo(makeParticles,[]);
 const [ready,setReady]=useState(false),[selected,setSelected]=useState<Phrase>(phrases[0]);
 useEffect(()=>{
  let cancelled=false;const img=new Image();
  img.onload=()=>{if(!cancelled){imageRef.current=img;setReady(true)}};
  img.onerror=()=>{if(!cancelled)setReady(false)};
  img.src=defaultPhoto;return()=>{cancelled=true};
 },[defaultPhoto]);
 useEffect(()=>{
  const canvas=canvasRef.current,img=imageRef.current;
  if(!canvas||!ready||!img)return;
  drawPortrait(canvas,img,particles);
 },[ready,particles]);
 const inspect=(event:MouseEvent<HTMLCanvasElement>)=>{
  const rect=event.currentTarget.getBoundingClientRect();
  const x=Math.max(0,Math.min(1,(event.clientX-rect.left)/rect.width));
  const y=Math.max(0,Math.min(1,(event.clientY-rect.top)/rect.height));
  const col=Math.min(COLS-1,Math.floor(x*COLS)),row=Math.min(ROWS-1,Math.floor(y*ROWS));
  setSelected(particles[row*COLS+col].phrase);
 };
 const touchStart=(event:TouchEvent<HTMLDivElement>)=>{
  if(event.touches.length===2){
   const dx=event.touches[0].clientX-event.touches[1].clientX;
   const dy=event.touches[0].clientY-event.touches[1].clientY;
   pinchStart.current={distance:Math.hypot(dx,dy),zoom};
  }
 };
 const touchMove=(event:TouchEvent<HTMLDivElement>)=>{
  if(event.touches.length===2&&pinchStart.current){
   event.preventDefault();
   const dx=event.touches[0].clientX-event.touches[1].clientX;
   const dy=event.touches[0].clientY-event.touches[1].clientY;
   setZoom(Math.max(1,Math.min(4,pinchStart.current.zoom*Math.hypot(dx,dy)/pinchStart.current.distance)));
  }
 };
 const touchEnd=(event:TouchEvent<HTMLDivElement>)=>{if(event.touches.length<2)pinchStart.current=null};
 return <section className="love-portrait">
  <button className="portrait-back" onClick={back}><ArrowLeft size={15}/> Back</button>
  <div className="portrait-heading"><span>✦ 7,200 LITTLE LOVE NOTES ✦</span><h2>Every word is <em>for you.</em></h2><p>One photograph, made of a thousand ways to say I love you.</p></div>
  <div className="portrait-frame" onTouchStart={touchStart} onTouchMove={touchMove} onTouchEnd={touchEnd}>{ready?<canvas className="portrait-canvas" ref={canvasRef} onClick={inspect} style={{transform:`scale(${zoom})`}} aria-label="Portrait formed from 7200 characters sampled from multilingual love phrases" onDoubleClick={()=>setZoom(1)}/> :<div className="portrait-loading"><Heart fill="currentColor"/> Gathering every little I love you…</div>}</div>
  <div className="portrait-zoom-hint">Pinch with two fingers to zoom · Double-tap to reset · {Math.round(zoom*100)}%</div>
  <div className="portrait-translation"><Heart size={15} fill="currentColor"/><span><b>{selected.language}</b> · {selected.text}</span></div>
  <p className="portrait-footnote">7,200 letter marks drawn from 72 love phrases. One person who means the world.</p>
  <p className="portrait-final">“If I had every language, I’d still find a new way to love you.”</p>
 </section>;
}
