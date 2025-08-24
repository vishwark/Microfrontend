import React from 'react';
import { createRoot } from 'react-dom/client';
import Settings from './Settings';

// Mount function to start the app
const mount = (el) => {
  const root = createRoot(el);
  root.render(<Settings />);
};

// If we are in development and running in isolation,
// mount immediately
if (process.env.NODE_ENV === 'development') {
  const devRoot = document.getElementById('root');
  if (devRoot) {
    mount(devRoot);
  }
}

// We are running through the container
// and we should export the mount function
export { mount };
