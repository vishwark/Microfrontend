// This file is required for Module Federation to work correctly
// It imports the bootstrap.js file, which contains the actual application code
// This allows the container app to load the remote modules before initializing the React application

import('./bootstrap');
