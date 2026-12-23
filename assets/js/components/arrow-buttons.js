import { roundButton } from './round-button.js';

/** `attribute` receives -1 on the previous button and 1 on the next one. */
export const previousButton = (attribute) => roundButton({
  action: `${attribute}="-1"`,
  labelKey: 'gallery.previous',
  iconName: 'chevron',
  iconClass: 'icon--previous',
});

export const nextButton = (attribute) => roundButton({
  action: `${attribute}="1"`,
  labelKey: 'gallery.next',
  iconName: 'chevron',
  iconClass: 'icon--next',
});
