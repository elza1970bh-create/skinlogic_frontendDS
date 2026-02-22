import React, { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ErrorBoundary } from 'react-error-boundary';

// Layout Components
import Layout from './components/Layout';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorFallback from './components/ErrorBoundary';
import SeoHead from './components/SeoHead';

// Contexts
import { LeadCaptureProvider } from './contexts/LeadCaptureContext';

// Lazy loading for code splitting
const HomePage = lazy(() => import('./modules/home/pages/HomePage'));
const DiagnosticPage = lazy(() => import('./modules/diagnostic/pages/DiagnosticPage'));
const ProductsPage = lazy(() => import('./modules/products/pages/ProductsPage'));
const PartnersPage = lazy(() => import('./modules/partners/pages/PartnersPage'));

function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <HelmetProvider>
        <LeadCaptureProvider>
          <HashRouter>
            <SeoHead 
              title="SkinLogic - Análise Dermatológica Inteligente"
              description="Plataforma avançada para análise de pele e recomendações personalizadas baseadas em ciência"
              image="/og-image.jpg"
              url="https://skinlogic.vercel.app"
            />
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={
                  <Suspense fallback={<LoadingSpinner text="Carregando..." />}>
                    <HomePage />
                  </Suspense>
                } />
                <Route path="diagnostic" element={
                  <Suspense fallback={<LoadingSpinner text="Carregando..." />}>
                    <DiagnosticPage />
                  </Suspense>
                } />
                <Route path="products" element={
                  <Suspense fallback={<LoadingSpinner text="Carregando..." />}>
                    <ProductsPage />
                  </Suspense>
                } />
                <Route path="partners" element={
                  <Suspense fallback={<LoadingSpinner text="Carregando..." />}>
                    <PartnersPage />
                  </Suspense>
                } />
              </Route>
            </Routes>
          </HashRouter>
        </LeadCaptureProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;