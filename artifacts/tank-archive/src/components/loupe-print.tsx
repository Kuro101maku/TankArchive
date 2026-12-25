import { useEffect, useRef, useState } from 'react';
import type { Photo } from '@/data/tanks';
import { PhotoPlaceholder, photoUrl } from '@/components/plate';
import { prefersReducedMotion } from '@/lib/navigation';

const ZOOM = 1.45;
const START = { x: 0.68, y: 0.32 };
const REST = { x: 0.4, y: 0.37 };

/** Тонированный отпечаток и лупа, под которой виден исходный цвет снимка. */
export function LoupePrint({ photo }: { photo: Photo }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const loupeRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    const loupe = loupeRef.current;
    const lens = lensRef.current;
    if (failed || !frame || !loupe || !lens) return;

    const still = prefersReducedMotion();
    const at = { ...(still ? REST : START) };
    const target = { ...REST };
    let width = 0;
    let height = 0;
    let size = 0;
    let raf = 0;
    let ease = 0.022;

    const paint = () => {
      const x = at.x * width;
      const y = at.y * height;
      loupe.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0)`;
      lens.style.transform = `translate3d(${size / 2 - x * ZOOM}px, ${size / 2 - y * ZOOM}px, 0)`;
    };
    const tick = () => {
      at.x += (target.x - at.x) * ease;
      at.y += (target.y - at.y) * ease;
      const settled = Math.abs(target.x - at.x) + Math.abs(target.y - at.y) < 0.0005;
      if (settled) Object.assign(at, target);
      paint();
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const measure = () => {
      width = frame.clientWidth;
      height = frame.clientHeight;
      size = loupe.clientWidth;
      lens.style.width = `${width * ZOOM}px`;
      lens.style.height = `${height * ZOOM}px`;
      paint();
    };
    const move = (event: PointerEvent) => {
      const box = frame.getBoundingClientRect();
      target.x = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
      target.y = Math.min(1, Math.max(0, (event.clientY - box.top) / box.height));
      ease = 0.16;
      if (still) {
        Object.assign(at, target);
        paint();
      } else if (!raf) raf = requestAnimationFrame(tick);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    frame.addEventListener('pointermove', move);
    frame.addEventListener('pointerdown', move);
    const timer = still
      ? 0
      : window.setTimeout(() => {
          if (!raf) raf = requestAnimationFrame(tick);
        }, 900);

    return () => {
      observer.disconnect();
      frame.removeEventListener('pointermove', move);
      frame.removeEventListener('pointerdown', move);
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [failed]);

  return (
    <div ref={frameRef} className="loupe-print" style={{ aspectRatio: `${photo.width} / ${photo.height}` }}>
      {failed ? (
        <PhotoPlaceholder />
      ) : (
        <>
          <div className="mono-paper">
            <img src={photoUrl(photo)} width={photo.width} height={photo.height} alt={photo.caption} fetchPriority="high" onError={() => setFailed(true)} />
          </div>
          <div ref={loupeRef} className="loupe" aria-hidden="true">
            <img ref={lensRef} src={photoUrl(photo)} alt="" />
          </div>
        </>
      )}
    </div>
  );
}
