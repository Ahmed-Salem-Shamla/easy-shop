/**
 * The system map. Text: structure.<id>.title, structure.<id>.text, structure.<id>.<item>
 *
 * screenshots: screenshot group whose names link to their picture
 * items:       names without a picture
 */
export const SYSTEM_NODES = {
  app: { technology: 'Flutter, Bloc', hasText: true, screenshots: 'app', items: [] },
  dashboard: {
    technology: 'Next.js',
    hasText: true,
    screenshots: 'dashboard',
    items: ['categories', 'payments', 'notifications', 'cms', 'admins'],
  },
  api: {
    technology: 'ASP.NET Core',
    hasText: true,
    items: ['auth', 'roles', 'ownership', 'limits', 'realtime', 'push'],
  },
  database: {
    technology: 'SQL Server',
    hasText: false,
    items: ['tables', 'soft', 'indexes', 'migrations'],
  },
};
