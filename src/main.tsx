import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import '@/globals.css';
import CreatePage from '@/pages/CreatePage';
import HomePage from '@/pages/HomePage';
import ProfilePage from '@/pages/ProfilePage';
import DemoPageByClaude from './pages/DemoPageByClaude';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/p/:id" element={<ProfilePage />} />
        <Route path="/demo" element={<DemoPageByClaude />} />
        {/* 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
