# Танковый архив

Веб-каталог танковой техники.

## Публикация

После добавления исходных файлов сайт будет автоматически собираться и публиковаться через GitHub Actions:
https://kuro101maku.github.io/TankArchive/

Исходный проект находится в `artifacts/tank-archive`. Сборка выполняется из корня репозитория:

```bash
pnpm install --frozen-lockfile
PORT=18774 BASE_PATH=/TankArchive/ pnpm --filter @workspace/tank-archive run build
```

Workflow автоматической публикации: `.github/workflows/deploy.yml`.
