import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { cleanLegacyRoute } from './utils/legacyRoutes';

const legacyRoute = cleanLegacyRoute(window.location.hash);
if (legacyRoute) window.history.replaceState(null, '', legacyRoute);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
