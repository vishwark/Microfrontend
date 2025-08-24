import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const mount = () => {
  const rootElement = document.getElementById('root');
  const root = createRoot(rootElement);
  root.render(<App />);
};

// Mount immediately in development
if (process.env.NODE_ENV === 'development') {
  mount();
}

export { mount };
