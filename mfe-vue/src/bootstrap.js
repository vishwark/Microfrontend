import { createApp } from 'vue';
import App from './App.vue';

// Mount function to start the app
const mount = (el) => {
  const app = createApp(App);
  app.mount(el);
  
  return {
    unmount: () => {
      app.unmount();
    }
  };
};

// If we are in development and running in isolation,
// mount immediately
if (process.env.NODE_ENV === 'development') {
  const devRoot = document.getElementById('app');
  if (devRoot) {
    mount(devRoot);
  }
}

// We are running through the container
// and we should export the mount function
export { mount };
