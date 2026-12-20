import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { ArrowLeft, Heart, Minus, Plus, RotateCcw } from 'lucide-react';
import './LovePortrait.css';

const LOVE_TEXT = 'I love you';
const COUNT = 7200;
const COLS = 60;
const ROWS = 120;

function drawPortrait(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  // High-resolution backing canvas: 7,200 complete English phrases, not isolated letters.
  const width = 1440;
  const height = 2560;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  ctx.fillStyle = '#09070b';
  ctx.fillRect(0, 0, width, height);

  const sample = document.createElement('canvas');
  sample.width = COLS;
  sample.height = ROWS;
  const sampleCtx = sample.getContext('2d', { willReadFrequently: true });
  if (!sampleCtx) return;

  const scale = Math.max(COLS / image.width, ROWS / image.height);
  const sw = image.width * scale;
  const sh = image.height * scale;
  sampleCtx.fillStyle = '#09070b';
  sampleCtx.fillRect(0, 0, COLS, ROWS);
  sampleCtx.drawImage(image, (COLS - sw) / 2, (ROWS - sh) / 2, sw, sh);

  const pixels = sampleCtx.getImageData(0, 0, COLS, ROWS).data;
  const cellW = width / COLS;
  const cellH = height / ROWS;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // Slightly larger lettering and a punchier contrast curve make the face read clearly on phones.
  ctx.font = '5px Arial, sans-serif';

  for (let i = 0; i < COUNT; i++) {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const pixel = (row * COLS + col) * 4;
    const rawLuminance = (
      pixels[pixel] * 0.2126 +
      pixels[pixel + 1] * 0.7152 +
      pixels[pixel + 2] * 0.0722
    ) / 255;

    // Expand midtones so facial features and clothing folds survive the text conversion.
    const luminance = Math.max(0, Math.min(1, (rawLuminance - 0.055) * 1.42));
    if (luminance > 0.78) ctx.fillStyle = '#fff1f5';
    else if (luminance > 0.55) ctx.fillStyle = '#ff9db8';
    else if (luminance > 0.32) ctx.fillStyle = '#f04f83';
    else ctx.fillStyle = '#a82954';

    ctx.globalAlpha = 0.88 + luminance * 0.12;
    ctx.fillText(
      LOVE_TEXT,
      (col + 0.5) * cellW,
      (row + 0.5) * cellH,
      cellW - 1
    );
  }
  ctx.globalAlpha = 1;
}

export default function LovePortrait({
  defaultPhoto,
  back
}: {
  defaultPhoto: string;
  back: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const pinchStart = useRef<{ distance: number; zoom: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      imageRef.current = image;
      setReady(true);
      setFailed(false);
    };
    image.onerror = () => {
      if (!cancelled) setFailed(true);
    };
    image.src = defaultPhoto;
    return () => { cancelled = true; };
  }, [defaultPhoto]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;
    if (!canvas || !image || !ready) return;
    drawPortrait(canvas, image);
  }, [ready]);

  const touchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 2) return;
    const dx = event.touches[0].clientX - event.touches[1].clientX;
    const dy = event.touches[0].clientY - event.touches[1].clientY;
    pinchStart.current = { distance: Math.hypot(dx, dy), zoom };
  };

  const touchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 2 || !pinchStart.current) return;
    event.preventDefault();
    const dx = event.touches[0].clientX - event.touches[1].clientX;
    const dy = event.touches[0].clientY - event.touches[1].clientY;
    const distance = Math.hypot(dx, dy);
    setZoom(Math.max(1, Math.min(5, pinchStart.current.zoom * distance / pinchStart.current.distance)));
  };

  const touchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length < 2) pinchStart.current = null;
  };

  return (
    <section className="love-portrait">
      <button className="portrait-back" onClick={back}><ArrowLeft size={15} /> Back</button>
      <div className="portrait-heading">
        <span>✦ 7,200 LITTLE LOVE NOTES ✦</span>
        <h2>Every word is <em>for you.</em></h2>
        <p>One photograph, made entirely from the words “I love you”.</p>
      </div>

      <div
        className="portrait-frame"
        onTouchStart={touchStart}
        onTouchMove={touchMove}
        onTouchEnd={touchEnd}
      >
        {ready ? (
          <canvas
            className="portrait-canvas"
            ref={canvasRef}
            style={{ transform: `scale(${zoom})` }}
            aria-label="A portrait composed of 7,200 repetitions of the English phrase I love you"
            onDoubleClick={() => setZoom(1)}
          />
        ) : (
          <div className="portrait-loading">
            <Heart fill="currentColor" />
            {failed ? 'The photograph could not be loaded.' : 'Gathering 7,200 little I love yous…'}
          </div>
        )}
      </div>

      <div className="portrait-zoom-controls">
        <button onClick={() => setZoom(value => Math.max(1, value - 0.5))} aria-label="Zoom out"><Minus size={15} /></button>
        <span>{Math.round(zoom * 100)}%</span>
        <button onClick={() => setZoom(value => Math.min(5, value + 0.5))} aria-label="Zoom in"><Plus size={15} /></button>
        <button onClick={() => setZoom(1)} aria-label="Reset zoom"><RotateCcw size={14} /></button>
      </div>
      <p className="portrait-zoom-hint">Pinch with two fingers to zoom · Double-tap or reset to return</p>

      <div className="portrait-translation">
        <Heart size={15} fill="currentColor" />
        <span><b>English</b> · I love you</span>
      </div>
      <p className="portrait-footnote">Exactly 7,200 repetitions of “I love you” · One person who means the world.</p>
      <p className="portrait-final">“If I had every word in the world, I’d still choose these three.”</p>
    </section>
  );
}
