import React, { useEffect, useRef } from 'react';
import { createApp } from 'vue';
import Profile from './components/Profile.vue';

const ProfileWrapper = () => {
  const containerRef = useRef(null);
  const appRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      // Create a new Vue app instance
      appRef.current = createApp(Profile);
      
      // Mount the Vue app to the container
      appRef.current.mount(containerRef.current);
    }

    // Cleanup when component unmounts
    return () => {
      if (appRef.current) {
        appRef.current.unmount();
      }
    };
  }, []);

  return <div ref={containerRef}></div>;
};

export default ProfileWrapper;
