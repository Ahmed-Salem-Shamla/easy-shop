/** The five stops of the order. Text: route.<id>.title and route.<id>.text */
export const ORDER_STEPS = ['place', 'save', 'live', 'update', 'notify'];

export const FIRST_STEP = 1;

/** The steps during which each device is in focus. */
export const DEVICE_STEPS = {
  phone: [1, 5],
  api: [2],
  dashboard: [3, 4],
};

/** What the phone shows during each step. */
export const PHONE_SCREENS = [
  { screenshot: 'checkout', steps: [1, 2] },
  { screenshot: 'order', steps: [3, 4] },
  { screenshot: 'notifications', steps: [5] },
];

export const DASHBOARD_SCREEN = 'orders';
