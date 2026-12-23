import { arrowKeyStep } from '../../utils/arrow-key-step.js';
import { wrapIndex } from '../../utils/wrap-index.js';
import { selectTab } from './select-tab.js';

export function startTabs() {
  const tabs = [...document.querySelectorAll('#gallery [role="tab"]')];

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab, tabs));
    tab.addEventListener('keydown', (event) => {
      const step = arrowKeyStep(event.key);
      if (!step) return;
      const next = tabs[wrapIndex(index + step, tabs.length)];
      selectTab(next, tabs);
      next.focus();
    });
  });
}
