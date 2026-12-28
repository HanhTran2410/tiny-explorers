import { createRoot } from 'react-dom/client';
import { App } from './App';
import { AppProvider } from './state';
import './styles.css';

// No StrictMode: its double-mounted effects would start and cancel every spoken line in development.
createRoot(document.getElementById('root')!).render(
  <AppProvider>
    <App />
  </AppProvider>,
);
