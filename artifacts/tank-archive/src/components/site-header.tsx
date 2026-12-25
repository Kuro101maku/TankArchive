import { PageLink, SectionLink } from '@/components/links';

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap site-header-row">
        <PageLink href="/" className="wordmark" testId="link-home" ariaLabel="Танковый архив, на главную">
          <span className="wordmark-full">Танковый архив</span>
          <span className="wordmark-short" aria-hidden="true">ТА</span>
        </PageLink>
        <nav aria-label="Разделы">
          <SectionLink section="catalogue" testId="link-nav-catalogue">Каталог</SectionLink>
          <SectionLink section="sources" testId="link-nav-sources">Источники</SectionLink>
        </nav>
      </div>
    </header>
  );
}
