import type { Photo } from '@/data/tanks';
import { ExternalLink } from '@/components/links';

const licenseName = (license: string) =>
  license === 'Public domain' ? 'Public domain (общественное достояние)' : license;

export function PhotoCredit({ photo, id }: { photo: Photo; id: string }) {
  return (
    <p className="credit">
      <span>Автор: {photo.author}</span>
      <span>
        Лицензия:{' '}
        {photo.licenseUrl ? (
          <ExternalLink href={photo.licenseUrl} testId={`link-license-${id}`}>{licenseName(photo.license)}</ExternalLink>
        ) : (
          licenseName(photo.license)
        )}
      </span>
      <ExternalLink href={photo.pageUrl} testId={`link-commons-${id}`}>Страница на Wikimedia Commons</ExternalLink>
    </p>
  );
}
