import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import { App } from './App.jsx';
import './style.css';

const root = document.getElementById('root');
if (root) {
  const app = <App path={window.location.pathname} />;
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
