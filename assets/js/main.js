import { startBehaviors } from './app/start-behaviors.js';

const app = document.getElementById('app');

if (!app.hasAttribute('data-prerendered')) {
  const { renderInBrowser } = await import('./app/render-in-browser.js');
  renderInBrowser(app);
}

startBehaviors();
