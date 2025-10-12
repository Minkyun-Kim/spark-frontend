import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import faviconUrl from './assets/logo_00.png';

const ensureFavicon = () => {
  const existingLink = document.querySelector("link[rel='icon']");
  if (existingLink) {
    existingLink.type = 'image/png';
    existingLink.href = faviconUrl;
    return;
  }

  const link = document.createElement('link');
  link.rel = 'icon';
  link.type = 'image/png';
  link.href = faviconUrl;
  document.head.appendChild(link);
};

ensureFavicon();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
