import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { AuthProvider } from './components/AuthContext';

// Purane localStorage cache keys hata do jo store.js se aate the
const OLD_KEYS = ['blog_posts', 'blog_categories', 'blog_comments', 'user'];
OLD_KEYS.forEach((key) => localStorage.removeItem(key));

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
