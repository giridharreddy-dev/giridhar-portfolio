import React from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App.jsx';

export function render(path) {
  return renderToString(<App path={path} />);
}

export { profile, projects, projectPath, normalizePath } from './data/site.js';
