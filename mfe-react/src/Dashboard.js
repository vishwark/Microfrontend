import React, { useEffect, useState } from 'react';

// Import components from shared-ui
const Button = React.lazy(() => import('sharedUi/Button'));

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [storeModule, setStoreModule] = useState(null);
  
  // Load the auth store
  useEffect(() => {
    const loadAuthStore = async () => {
      try {
        const module = await import('sharedState/store');
        setStoreModule(module);
        
        // Get the current user
        const currentUser = module.authStore.getState().user;
        setUser(currentUser);
        
        // Subscribe to changes
        const unsubscribe = module.authStore.subscribe(
          state => setUser(state.user)
        );
        
        return () => {
          unsubscribe();
        };
      } catch (error) {
        console.error('Failed to load auth store:', error);
      }
    };
    
    loadAuthStore();
  }, []);
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>Dashboard</h2>
      
      {user ? (
        <div>
          <h3>Welcome, {user.name}!</h3>
          <p>Email: {user.email}</p>
          <p>Role: {user.role}</p>
          <div style={{ marginTop: '20px' }}>
            <h4>Dashboard Content</h4>
            <p>This is the React Dashboard microfrontend.</p>
            <p>It displays information from the shared auth store.</p>
          </div>
        </div>
      ) : (
        <div>
          <p>You are not logged in.</p>
          <p>Please go to the Profile page to log in.</p>
          <React.Suspense fallback="Loading Button...">
            <Button variant="primary">Dashboard Action</Button>
          </React.Suspense>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
