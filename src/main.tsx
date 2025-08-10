import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router';
import { store } from './app/store';
import './i18n';
import './index.css';
import router from './router/index.ts';

const container = document.getElementById('root');

if (container) {
  createRoot(document.getElementById('root')!).render(
    // <StrictMode>
    <Provider store={store}>
      <React.Suspense fallback={<p>Handle Loading Global</p>}>
        <RouterProvider router={router} />
      </React.Suspense>
    </Provider>,
    // </StrictMode>,
  );
} else {
  throw new Error(
    "Root element with ID 'root' was not found in the document. Ensure there is a corresponding HTML element with the ID 'root' in your HTML file.",
  );
}
