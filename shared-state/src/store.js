import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Create a simple store without React hooks
const createStore = () => {
  // Check if we already have an instance of the store
  if (typeof window !== 'undefined' && window.__SHARED_AUTH_STORE__) {
    return window.__SHARED_AUTH_STORE__;
  }

  // Create a new store instance
  const store = {
    state: {
      user: null
    },
    listeners: [],
    getState() {
      return this.state;
    },
    setState(newState) {
      this.state = { ...this.state, ...newState };
      this.listeners.forEach(listener => listener(this.state));
    },
    subscribe(listener) {
      this.listeners.push(listener);
      return () => {
        this.listeners = this.listeners.filter(l => l !== listener);
      };
    },
    login(user) {
      this.setState({ user });
      // Save to localStorage for persistence
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem('auth-storage', JSON.stringify({ state: { user } }));
      }
    },
    logout() {
      this.setState({ user: null });
      // Clear from localStorage
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem('auth-storage', JSON.stringify({ state: { user: null } }));
      }
    },
    // Initialize from localStorage if available
    init() {
      if (typeof window !== 'undefined' && window.localStorage) {
        const stored = window.localStorage.getItem('auth-storage');
        if (stored) {
          try {
            const { state } = JSON.parse(stored);
            if (state && state.user) {
              this.state.user = state.user;
            }
          } catch (e) {
            console.error('Failed to parse stored auth state', e);
          }
        }
      }
      return this;
    }
  };

  // Initialize the store
  store.init();

  // Save the store instance globally
  if (typeof window !== 'undefined') {
    window.__SHARED_AUTH_STORE__ = store;
  }

  return store;
};

// Create and export a singleton instance
const authStore = createStore();

export { authStore };
