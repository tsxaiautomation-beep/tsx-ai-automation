import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const rootEl = document.getElementById('root');
const initialPath = window.location.pathname;

const appElement = (
  <React.StrictMode>
    <App initialPath={initialPath} />
  </React.StrictMode>
);

// Use hydrateRoot when pre-rendered SSG markup exists in #root; createRoot during vite dev
if (rootEl && rootEl.children && rootEl.children.length > 0) {
  ReactDOM.hydrateRoot(rootEl, appElement);
} else if (rootEl) {
  ReactDOM.createRoot(rootEl).render(appElement);
}
