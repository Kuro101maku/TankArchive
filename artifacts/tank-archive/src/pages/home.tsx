import { useEffect } from 'react';
import { tanks } from '@/data/tanks';
import { Catalogue } from '@/components/catalogue';
import { SectionLink } from '@/components/links';
import { LoupePrint } from '@/components/loupe-print';

const cover = tanks[0];

export default function Home() {
  useEffect(() => {
    document.title = 'Танковый архив — цифровой музейный каталог';
  }, []);

  return (
    <main>
      <section className="wrap hero" aria-labelledby="hero-title">
        <div className="hero-title-box">
          <h1 id="hero-title" tabIndex={-1} aria-label="Танковый архив">
            <span aria-hidden="true"><span>Танковый</span></span>{' '}
            <span aria-hidden="true"><span>архив</span></span>
          </h1>
        </div>
        <figure className="hero-figure">
          <LoupePrint photo={cover.photo} />
          <figcaption>
            <span>{cover.photo.caption}</span>
            <span>Фото: {cover.photo.author}, {cover.photo.license}</span>
          </figcaption>
        </figure>
        <div className="hero-text">
          <p className="hero-lead">Десять машин, от Второй мировой до поздней холодной войны.</p>
          <SectionLink section="catalogue" className="solid-button" testId="button-open-catalogue">
            Открыть каталог
            <svg aria-hidden="true" viewBox="0 0 12 18"><path d="M6 0v16M1 11l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.300" /></svg>
          </SectionLink>
        </div>
      </section>
      <Catalogue />
    </main>
  );
}
