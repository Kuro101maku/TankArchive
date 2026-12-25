import { tanks, type Source } from '@/data/tanks';
import { ExternalLink, PageLink, SectionLink } from '@/components/links';
import { PhotoCredit } from '@/components/photo-credit';
import { unitNumber } from '@/lib/search';

const sources: Source[] = [
  ...new Map(
    tanks
      .flatMap((tank) => [
        ...tank.history.flatMap((paragraph) => paragraph.sources),
        ...tank.facts.map((fact) => fact.source),
        tank.highlight.source,
        ...(tank.models ?? []).map((model) => model.source),
      ])
      .map((source) => [source.url, source]),
  ).values(),
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <section id="sources" tabIndex={-1} aria-labelledby="sources-title" className="footer-sources">
          <h2 id="sources-title">Источники</h2>
          <ol>
            {sources.map((source, i) => (
              <li key={source.url}>
                <ExternalLink href={source.url} testId={`link-source-${i}`}>{source.title}</ExternalLink>
              </li>
            ))}
          </ol>
        </section>

        <section id="photos" tabIndex={-1} aria-labelledby="photos-title" className="footer-photos">
          <div>
            <h2 id="photos-title">Фотографии</h2>
            <p className="footer-small">Wikimedia Commons. Копии уменьшены, местами кадрированы и тонированы.</p>
          </div>
          <ol>
            {tanks.map((tank) => (
              <li key={tank.id}>
                <span className="footer-num">{unitNumber(tank)}</span>
                <div>
                  <PageLink href={`/tank/${tank.id}`} className="footer-name" testId={`link-credit-${tank.id}`}>{tank.name}</PageLink>
                  <PhotoCredit photo={tank.photo} id={`footer-${tank.id}`} />
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="footer-end">
          <span className="footer-mark">Танковый архив</span>
          <nav aria-label="Разделы в подвале">
            <SectionLink section="catalogue" testId="link-footer-catalogue">Каталог</SectionLink>
            <SectionLink section="sources" testId="link-footer-sources">Источники</SectionLink>
            <SectionLink section="photos" testId="link-footer-photos">Фотографии</SectionLink>
          </nav>
        </div>
      </div>
    </footer>
  );
}
