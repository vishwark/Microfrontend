import React, { useEffect, useState } from 'react';

// Import components from shared-ui
const Button = React.lazy(() => import('sharedUi/Button'));

const Settings = () => {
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
  
  const handleLogout = () => {
    if (storeModule && storeModule.authStore) {
      storeModule.authStore.logout();
    }
  };
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>Settings</h2>
      
      {user ? (
        <div>
          <div style={{ 
            border: '1px solid #ddd', 
            borderRadius: '8px', 
            padding: '20px',
            marginBottom: '20px',
            backgroundColor: '#f9f9f9'
          }}>
            <h3>User Settings</h3>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
            
            <div style={{ marginTop: '20px' }}>
              <React.Suspense fallback="Loading Button...">
                <Button 
                  variant="secondary" 
                  onClick={handleLogout}
                  style={{ marginRight: '10px' }}
                >
                  Logout
                </Button>
              </React.Suspense>
            </div>
          </div>
          
          <div style={{ marginTop: '30px' }}>
            <h3>Application Settings</h3>
            <p>This is the Settings microfrontend.</p>
            <p>It demonstrates how to share state between different microfrontends.</p>
            <p>The logout button above will update the shared state, which will be reflected in all other microfrontends.</p>
          </div>
        </div>
      ) : (
        <div>
          <p>You are not logged in.</p>
          <p>Please go to the Profile page to log in.</p>
        </div>
      )}
    </div>
  );
};

export default Settings;
