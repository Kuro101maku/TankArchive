import { eraLabels, type Tank } from '@/data/tanks';
import { PageLink } from '@/components/links';
import { Plate } from '@/components/plate';
import { unitNumber } from '@/lib/search';

export function CatalogueEntry({ tank }: { tank: Tank }) {
  return (
    <article className="entry" data-testid={`card-tank-${tank.id}`}>
      <div className="entry-plate" data-plate={tank.id}>
        <Plate photo={tank.photo} />
      </div>
      <div className="entry-text">
        <p className="entry-line">
          <span className="unit">№ {unitNumber(tank)}</span>
          <span>{tank.years}</span>
        </p>
        <h3>
          <PageLink href={`/tank/${tank.id}`} morph className="entry-link" testId={`link-tank-${tank.id}`}>{tank.name}</PageLink>
        </h3>
        <p className="entry-sub">{tank.subtitle}</p>
        <p className="entry-lead">{tank.lead}</p>
        <p className="entry-meta">
          <span>{tank.country}</span>
          <span>{eraLabels[tank.era]}</span>
        </p>
      </div>
    </article>
  );
}
