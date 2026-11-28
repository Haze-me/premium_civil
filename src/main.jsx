import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// A link such as /#contact arrives before React has drawn the section.
if (window.location.hash) {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView()),
  );
}
