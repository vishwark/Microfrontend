import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Lazy load the microfrontends
const DashboardApp = lazy(() => import('mfeReact/Dashboard'));
const ProfileApp = lazy(() => import('mfeVue/Profile'));
const SettingsApp = lazy(() => import('mfeReact2/Settings'));

// Simple header component to avoid hooks issues
const SimpleHeader = () => {
  const navLinks = [
    { label: 'Dashboard', path: '/' },
    { label: 'Profile', path: '/profile' },
    { label: 'Settings', path: '/settings' },
  ];
  
  return (
    <header style={{ 
      backgroundColor: '#f8f9fa',
      padding: '15px 20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold', color: '#333' }}>
        Micro Frontend Demo
      </h1>
      <nav style={{ display: 'flex', gap: '15px' }}>
        {navLinks.map((link, index) => (
          <a 
            key={index} 
            href={link.path}
            style={{ 
              color: '#007bff',
              textDecoration: 'none',
              fontWeight: '500',
              cursor: 'pointer',
            }}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
};

const App = () => {
  
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <SimpleHeader />
        
        <main style={{ flex: 1, padding: '20px' }}>
          <Suspense fallback={<div>Loading...</div>}>
            <Routes>
              <Route path="/" element={<DashboardApp />} />
              <Route path="/profile" element={<ProfileApp />} />
              <Route path="/settings" element={<SettingsApp />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        
        <footer style={{ padding: '10px', textAlign: 'center', backgroundColor: '#f8f9fa' }}>
          <p>Micro Frontend Demo with Module Federation</p>
        </footer>
      </div>
    </BrowserRouter>
  );
};

export default App;
