/**
 * Every screenshot, in gallery order.
 * File: assets/images/<group>/<id>.webp    Text: shot.<group>.<id>
 * Phones get assets/images/<group>/small/<id>.webp, which is `smallWidth` wide.
 */
export const SCREENSHOTS = {
  app: {
    width: 720,
    height: 1507,
    smallWidth: 360,
    ids: [
      'splash', 'onboarding', 'login', 'home', 'store', 'product',
      'cart', 'checkout', 'order', 'orders', 'notifications', 'profile',
    ],
  },
  dashboard: {
    width: 1600,
    height: 900,
    smallWidth: 800,
    ids: ['analytics', 'orders', 'products', 'clients'],
  },
};
