import { useEffect, useRef, useState } from 'react';
import type { Photo } from '@/data/tanks';
import { PhotoPlaceholder, photoUrl } from '@/components/plate';
import { prefersReducedMotion } from '@/lib/navigation';

const COLS = 24;
const ROWS = 16;
/** Какую долю снимка надо пройти кистью, чтобы остальное проявилось само. */
const ENOUGH = 0.65;

interface Blot { x: number; y: number; r: number; age: number }

/**
 * Проявочная кисть: тонированный слой лежит на холсте поверх цветного снимка,
 * а движения мыши или пальца «растворяют» его расплывающимися каплями.
 */
export function DevelopPlate({ photo }: { photo: Photo }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const resetRef = useRef<() => void>(() => {});
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const frame = frameRef.current;
    const canvas = canvasRef.current;
    const image = imageRef.current;
    const context = canvas?.getContext('2d');
    if (failed || !frame || !canvas || !image || !context) return;

    const still = prefersReducedMotion();
    const visited = new Set<number>();
    let blots: Blot[] = [];
    let last: { x: number; y: number } | null = null;
    let raf = 0;
    let finished = false;

    const paint = () => {
      if (!image.naturalWidth) return;
      const width = Math.round(frame.clientWidth * Math.min(window.devicePixelRatio || 1, 2));
      const height = Math.round((width * photo.height) / photo.width);
      if (canvas.width === width && canvas.height === height) return;
      // При смене размера сохраняем уже проявленные участки.
      let keep: HTMLCanvasElement | null = null;
      if (canvas.dataset.painted) {
        keep = document.createElement('canvas');
        keep.width = canvas.width;
        keep.height = canvas.height;
        keep.getContext('2d')?.drawImage(canvas, 0, 0);
      }
      canvas.width = width;
      canvas.height = height;
      context.drawImage(keep ?? image, 0, 0, width, height);
      canvas.dataset.painted = 'yes';
      setReady(true);
    };

    const dissolve = (x: number, y: number, r: number, strength: number) => {
      const gradient = context.createRadialGradient(x, y, 0, x, y, r);
      gradient.addColorStop(0, `rgba(0,0,0,${strength})`);
      gradient.addColorStop(0.65, `rgba(0,0,0,${strength * 0.6})`);
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      context.globalCompositeOperation = 'destination-out';
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(x, y, r, 0, Math.PI * 2);
      context.fill();
      context.globalCompositeOperation = 'source-over';
    };

    const spread = () => {
      for (const blot of blots) {
        blot.age += 1;
        dissolve(blot.x, blot.y, blot.r * (0.55 + blot.age / 40), 0.13);
      }
      blots = blots.filter((blot) => blot.age < 28);
      raf = blots.length ? requestAnimationFrame(spread) : 0;
    };

    const stamp = (x: number, y: number) => {
      const radius = canvas.width * 0.065;
      const drop = {
        x: x + (Math.random() - 0.5) * radius * 2.4,
        y: y + (Math.random() - 0.5) * radius * 2.4,
        r: radius * (0.08 + Math.random() * 0.18),
        age: 0,
      };
      if (still) dissolve(x, y, radius, 1);
      else {
        blots.push({ x, y, r: radius * (0.8 + Math.random() * 0.4), age: 0 }, drop);
        if (!raf) raf = requestAnimationFrame(spread);
      }
      for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
          const dx = ((col + 0.5) / COLS) * canvas.width - x;
          const dy = ((row + 0.5) / ROWS) * canvas.height - y;
          if (dx * dx + dy * dy < radius * radius) visited.add(row * COLS + col);
        }
      }
    };

    const move = (event: PointerEvent) => {
      if (finished || !canvas.width) return;
      const box = canvas.getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width) * canvas.width;
      const y = ((event.clientY - box.top) / box.height) * canvas.height;
      const from = last ?? { x, y };
      const steps = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / (canvas.width * 0.03)));
      for (let i = 1; i <= steps; i++) stamp(from.x + ((x - from.x) * i) / steps, from.y + ((y - from.y) * i) / steps);
      last = { x, y };
      const share = visited.size / (COLS * ROWS);
      setProgress(Math.min(100, Math.round((share / ENOUGH) * 100)));
      if (share >= ENOUGH) {
        finished = true;
        setDone(true);
      }
    };
    const lift = () => { last = null; };

    resetRef.current = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      blots = [];
      visited.clear();
      finished = false;
      last = null;
      delete canvas.dataset.painted;
      canvas.width = 0;
      paint();
      setProgress(0);
      setDone(false);
    };

    paint();
    image.addEventListener('load', paint);
    const observer = new ResizeObserver(paint);
    observer.observe(frame);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerdown', move);
    canvas.addEventListener('pointerleave', lift);
    canvas.addEventListener('pointerup', lift);
    canvas.addEventListener('pointercancel', lift);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      image.removeEventListener('load', paint);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerdown', move);
      canvas.removeEventListener('pointerleave', lift);
      canvas.removeEventListener('pointerup', lift);
      canvas.removeEventListener('pointercancel', lift);
    };
  }, [photo, failed]);

  const toggle = () => {
    if (done) resetRef.current();
    else setDone(true);
  };

  return (
    <div className="develop">
      <div ref={frameRef} className="develop-frame" data-ready={ready || undefined} data-done={done || undefined} style={{ aspectRatio: `${photo.width} / ${photo.height}` }}>
        {failed ? (
          <PhotoPlaceholder />
        ) : (
          <>
            <img ref={imageRef} src={photoUrl(photo)} width={photo.width} height={photo.height} alt={photo.caption} onError={() => setFailed(true)} />
            <canvas ref={canvasRef} aria-hidden="true" />
          </>
        )}
      </div>
      {!failed && (
        <div className="develop-bar">
          <span className="develop-hint" role="status">
            {done ? 'Снимок проявлен' : progress ? `Проявлено ${progress}%` : 'Проведите по снимку, чтобы проявить цвет'}
          </span>
          <span className="develop-meter" aria-hidden="true"><span style={{ transform: `scaleX(${done ? 1 : progress / 100})` }} /></span>
          <button type="button" onClick={toggle} data-testid="button-develop">
            {done ? 'Тонировать снова' : 'Проявить целиком'}
          </button>
        </div>
      )}
    </div>
  );
}
