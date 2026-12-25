import { useEffect } from 'react';
import { useParams } from 'wouter';
import { eraLabels, tanks, type Scope, type Source, type Tank } from '@/data/tanks';
import { ExternalLink, PageLink } from '@/components/links';
import { PhotoCredit } from '@/components/photo-credit';
import { Plate } from '@/components/plate';
import { Reveal } from '@/components/reveal';
import { DevelopPlate } from '@/components/develop-plate';
import { catalogueHref } from '@/lib/navigation';
import { unitNumber } from '@/lib/search';
import NotFound from '@/pages/not-found';

const sourcesOf = (items: Source[]) => [...new Map(items.map((source) => [source.url, source])).values()];

/** Одна строка источников на весь раздел. */
function SourceLine({ items, id }: { items: Source[]; id: string }) {
  return (
    <p className="source-line">
      <span>Источник</span>
      {sourcesOf(items).map((source, i) => (
        <ExternalLink key={source.url} href={source.url} testId={`link-source-${id}-${i}`}>{source.title}</ExternalLink>
      ))}
    </p>
  );
}

const Family = ({ scope }: { scope: Scope }) =>
  scope === 'family' ? <span className="family">всё семейство</span> : null;

function BackLink({ tank, testId, children }: { tank: Tank; testId: string; children: string }) {
  return (
    <PageLink href={catalogueHref()} intent={{ kind: 'card', id: tank.id }} className="back" testId={testId}>
      <svg aria-hidden="true" viewBox="0 0 22 10"><path d="M22 5H2M6 1 2 5l4 4" fill="none" stroke="currentColor" strokeWidth="1.200" /></svg>
      {children}
    </PageLink>
  );
}

function TankRecord({ tank }: { tank: Tank }) {
  const position = tanks.indexOf(tank);
  const previous = tanks[(position + tanks.length - 1) % tanks.length];
  const next = tanks[(position + 1) % tanks.length];
  useEffect(() => {
    document.title = `${tank.name} — Танковый архив`;
  }, [tank]);

  return (
    <main className="record">
      <div className="wrap">
        <div className="record-bar">
          <BackLink tank={tank} testId="link-back-catalogue">К каталогу</BackLink>
          <span className="unit" data-testid="text-unit">{unitNumber(tank)} / {tanks.length}</span>
        </div>
        <header className="record-head">
          <h1 tabIndex={-1} data-testid="text-tank-name">{tank.name}</h1>
          <p className="record-sub">{tank.subtitle}</p>
          <dl className="record-meta">
            <div><dt>Страна</dt><dd>{tank.country}</dd></div>
            <div><dt>Эпоха</dt><dd>{eraLabels[tank.era]}</dd></div>
            <div><dt>Годы</dt><dd>{tank.years}</dd></div>
          </dl>
        </header>
      </div>

      <figure className="record-figure">
        <div
          className="record-plate"
          style={{ maxWidth: `min(1280px, calc(84svh * ${tank.photo.width / tank.photo.height}))` }}
        >
          <DevelopPlate photo={tank.photo} />
        </div>
        <figcaption className="wrap">
          <p className="record-caption">{tank.photo.caption}</p>
          <PhotoCredit photo={tank.photo} id={tank.id} />
        </figcaption>
      </figure>

      <div className="wrap">
        <section className="history" aria-labelledby="history-title">
          <h2 id="history-title">История</h2>
          <div className="history-body">
            {tank.history.map((paragraph, i) => (
              <Reveal key={i} className="history-row">
                <p className="history-text">{paragraph.text}</p>
                <Family scope={paragraph.scope} />
              </Reveal>
            ))}
            <SourceLine id="history" items={tank.history.flatMap((paragraph) => paragraph.sources)} />
          </div>
        </section>

        <aside className="highlight" aria-labelledby="highlight-title">
          <Reveal className="highlight-inner">
            <h2 id="highlight-title">{tank.highlight.title}</h2>
            <div>
              <p>{tank.highlight.text}</p>
              <SourceLine id="highlight" items={[tank.highlight.source]} />
            </div>
          </Reveal>
        </aside>

        {tank.models && (
          <section className="models" aria-labelledby="models-title">
            <Reveal><h2 id="models-title">Модели по годам</h2></Reveal>
            <ol>
              {tank.models.map((model) => (
                <li key={model.name}>
                  <Reveal className="model">
                    <h3>{model.name}</h3>
                    <p className="model-period">{model.period}</p>
                    <div><p>{model.text}</p></div>
                  </Reveal>
                </li>
              ))}
            </ol>
            <SourceLine id="models" items={tank.models.map((model) => model.source)} />
          </section>
        )}

        <section className="facts" aria-labelledby="facts-title">
          <Reveal><h2 id="facts-title">Паспорт машины</h2></Reveal>
          <dl>
            {tank.facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <dt>{fact.label} <Family scope={fact.scope} /></dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <SourceLine id="facts" items={tank.facts.map((fact) => fact.source)} />
        </section>
      </div>

      <nav className="neighbours" aria-label="Соседние записи">
        <PageLink href={`/tank/${previous.id}`} testId="link-previous">
          <span className="neighbour-line">Назад, {unitNumber(previous)}</span>
          <span className="neighbour-name">{previous.name}</span>
        </PageLink>
        <PageLink href={`/tank/${next.id}`} testId="link-next" className="neighbour-next">
          <span className="neighbour-line">Дальше, {unitNumber(next)}</span>
          <span className="neighbour-name">{next.name}</span>
          <span className="neighbour-photo" aria-hidden="true"><Plate photo={next.photo} decorative /></span>
        </PageLink>
      </nav>
      <div className="wrap record-end">
        <BackLink tank={tank} testId="link-back-catalogue-bottom">К каталогу</BackLink>
      </div>
    </main>
  );
}

export default function TankPage() {
  const { id } = useParams<{ id: string }>();
  const tank = tanks.find((item) => item.id === id);
  return tank ? <TankRecord key={tank.id} tank={tank} /> : <NotFound />;
}
