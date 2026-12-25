import { useState } from 'react';
import type { Photo } from '@/data/tanks';

// Внешние адреса Wikimedia должны использоваться напрямую; BASE_URL нужен
// только для локальных файлов, размещённых внутри GitHub Pages.
export const photoUrl = (photo: Photo) => {
  if (photo.file.startsWith("http://") || photo.file.startsWith("https://")) {
    // Wikimedia отдаёт уменьшенную копию вместо полного оригинала.
    const separator = photo.file.includes("?") ? "&" : "?";
    return `${photo.file}${separator}width=960`;
  }
  return `${import.meta.env.BASE_URL}${photo.file}`;
};

export function PhotoPlaceholder() {
  return (
    <div className="placeholder" role="img" aria-label="Схематическое изображение: фотография не загрузилась">
      <svg aria-hidden="true" viewBox="0 0 300 200" preserveAspectRatio="none">
        <path d="M0 0 300 200M300 0 0 200M150 0v200M0 100h300" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
      </svg>
      <span aria-hidden="true">схематическое изображение</span>
    </div>
  );
}

interface PlateProps {
  photo: Photo;
  eager?: boolean;
  decorative?: boolean;
}

/** Снимок целиком, в собственных пропорциях. */
export function Plate({ photo, eager = false, decorative = false }: PlateProps) {
  const [failed, setFailed] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const src = photoUrl(photo);
  const loading = eager ? 'eager' : 'lazy';
  return (
    <div
      className="plate"
      data-revealed={revealed || undefined}
      role="button"
      tabIndex={0}
      aria-label={revealed ? "Вернуть тонировку фотографии" : "Снять тонировку фотографии"}
      onClick={() => setRevealed((value) => !value)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setRevealed((value) => !value);
        }
      }}
      style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
    >
      {failed ? (
        <PhotoPlaceholder />
      ) : (
        <div className="plate-layers">
          <img src={src} width={photo.width} height={photo.height} alt={decorative ? '' : photo.caption} loading={loading} onError={() => setFailed(true)} />
          <div className="plate-mono" aria-hidden="true">
            <img src={src} width={photo.width} height={photo.height} alt="" loading={loading} />
          </div>
        </div>
      )}
    </div>
  );
}
