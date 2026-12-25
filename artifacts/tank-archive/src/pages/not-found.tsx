import { useEffect } from 'react';
import { SectionLink } from '@/components/links';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Запись не найдена — Танковый архив';
  }, []);

  return (
    <main className="wrap missing" data-testid="page-not-found">
      <div className="empty-frame" aria-hidden="true" />
      <div>
        <h1 tabIndex={-1}>Такой записи в архиве нет</h1>
        <SectionLink section="catalogue" className="solid-button" testId="link-missing-catalogue">Перейти в каталог</SectionLink>
      </div>
    </main>
  );
}
