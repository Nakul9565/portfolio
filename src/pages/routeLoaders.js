export const routeLoaders = {
  '/projects': () => import('./Projects'),
  '/experience': () => import('./Experience'),
  '/contact': () => import('./Contact'),
  '/blog': () => import('./Blog'),
};

