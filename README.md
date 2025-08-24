# Micro Frontend Demo with Webpack Module Federation

This project demonstrates a polyglot micro frontend architecture using Webpack Module Federation. It consists of multiple independent applications that work together as a single cohesive application.

## What's Inside

- **container-app**: React host application that loads all micro frontends
- **mfe-react**: React micro frontend for Dashboard
- **mfe-vue**: Vue 3 micro frontend for Profile with login functionality
- **mfe-react-2**: React micro frontend for Settings with logout functionality
- **shared-state**: Shared Zustand store for authentication and data
- **shared-ui**: Common UI components (React components wrapped as Web Components for Vue)

## How Module Federation Works in This Project

Module Federation allows multiple JavaScript applications to share code at runtime. In this project:

1. **Remote Modules**: Each micro frontend exposes components that can be consumed by the container app:
   - `mfe-react` exposes the Dashboard component
   - `mfe-vue` exposes the Profile component
   - `mfe-react-2` exposes the Settings component
   - `shared-state` exposes the Zustand store
   - `shared-ui` exposes UI components

2. **Shared Dependencies**: Critical libraries are shared to avoid duplication:
   - `react` and `react-dom` are singletons across React applications
   - `vue` is a singleton for Vue applications
   - `zustand` is a singleton across all applications

3. **Runtime Integration**: The container app dynamically loads micro frontends at runtime, not build time.

4. **State Sharing**: All micro frontends share the same Zustand store instance, enabling seamless state management.

## Prerequisites

- **Node.js**: Version 18 or higher is required to run this project.

## How to Run Each Project

Each project needs to be started separately. Open multiple terminal windows and run:

```bash
# Terminal 1: Start shared-state
cd shared-state
npm install  # Install dependencies
npm start    # Runs on port 3004

# Terminal 2: Start shared-ui
cd shared-ui
npm install  # Install dependencies
npm start    # Runs on port 3005

# Terminal 3: Start mfe-react (Dashboard)
cd mfe-react
npm install  # Install dependencies
npm start    # Runs on port 3001

# Terminal 4: Start mfe-vue (Profile)
cd mfe-vue
npm install  # Install dependencies
npm start    # Runs on port 3002

# Terminal 5: Start mfe-react-2 (Settings)
cd mfe-react-2
npm install  # Install dependencies
npm start    # Runs on port 3003

# Terminal 6: Start container-app (Host)
cd container-app
npm install  # Install dependencies
npm start    # Runs on port 3000
```

Then open your browser to http://localhost:3000 to see the application.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                      Browser (localhost:3000)                    │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Container App (React, :3000)                 │
│                                                                 │
│  ┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐│
│  │   Dashboard MFE │   │   Profile MFE   │   │  Settings MFE   ││
│  │  (React, :3001) │   │   (Vue, :3002)  │   │  (React, :3003) ││
│  └────────┬────────┘   └────────-┬────────┘   └────────┬────────┘│
└──────────┬┴────────────────────-┬┴────────────────────┬┴─────────┘
           │                      │                     │
           │                      ▼                     │
           │     ┌─────────────────────────────┐        │
           │     │      Shared UI (:3005)      │        │
           │     │    (React Components +      │        │
           └────►│      Web Components)        │◄───────┘
                 └────────────┬────────────────┘
                              │
                              ▼
                 ┌─────────────────────────────┐
                 │    Shared State (:3004)     │
                 │      (Zustand Store)        │
                 └─────────────────────────────┘
```

## Communication Flow

1. User visits the Container App
2. Container App loads all micro frontends
3. User navigates to Profile page (Vue MFE)
4. User logs in, which updates the shared Zustand store
5. Dashboard (React MFE) and Settings (React MFE) automatically reflect the logged-in state
6. User can log out from Settings page, which updates the shared state
7. All micro frontends reflect the logged-out state

## Technical Details

- **Module Federation**: Each app exposes and consumes modules via Webpack Module Federation
- **Shared State**: Zustand store with persistence is used for shared state management
- **Polyglot Architecture**: Mix of React and Vue applications working together
- **Web Components**: React components are wrapped as Web Components for use in Vue
- **Singleton Dependencies**: Critical libraries are shared as singletons to avoid duplication
