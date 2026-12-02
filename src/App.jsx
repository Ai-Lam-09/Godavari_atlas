import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { lazy, Suspense } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import PageWrapper from './components/layout/PageWrapper';
import ErrorBoundary from './components/shared/ErrorBoundary';
import CompareBar from './components/shared/CompareBar';
import { CompareProvider } from './context/CompareContext';
import { LangProvider } from './context/LangContext';
import ChatWidget from './components/chat/ChatWidget';

const OverviewPage      = lazy(() => import('./pages/OverviewPage'));
const MapPage           = lazy(() => import('./pages/MapPage'));
const FactoriesPage     = lazy(() => import('./pages/FactoriesPage'));
const FactoryDetailPage = lazy(() => import('./pages/FactoryDetailPage'));
const PollutionPage     = lazy(() => import('./pages/PollutionPage'));
const AboutPage         = lazy(() => import('./pages/AboutPage'));
const ComparePage       = lazy(() => import('./pages/ComparePage'));
const ReportBuilderPage = lazy(() => import('./pages/ReportBuilderPage'));

function AppContent() {
    const location = useLocation();
    const isMapPage = location.pathname === '/map';

    return (
        <div className="min-h-screen">
            <Header />
            <div className="flex min-h-screen flex-col pt-16 lg:ml-64 lg:pt-0">
                <div className="flex-grow">
                    <ErrorBoundary>
                    <Suspense fallback={<div className="flex h-64 items-center justify-center text-tick text-ink-muted font-medium">Loading atlas…</div>}>
                        <AnimatePresence mode="wait">
                            <Routes location={location} key={location.pathname}>
                                <Route path="/"         element={<PageWrapper><OverviewPage /></PageWrapper>} />
                                <Route path="/map"       element={<PageWrapper fullWidth><MapPage /></PageWrapper>} />
                                <Route path="/factories" element={<PageWrapper><FactoriesPage /></PageWrapper>} />
                                <Route path="/factory/:id" element={<PageWrapper><FactoryDetailPage /></PageWrapper>} />
                                <Route path="/pollution" element={<PageWrapper><PollutionPage /></PageWrapper>} />
                                <Route path="/about"     element={<PageWrapper><AboutPage /></PageWrapper>} />
                                <Route path="/compare"   element={<PageWrapper><ComparePage /></PageWrapper>} />
                                <Route path="/report"    element={<PageWrapper><ReportBuilderPage /></PageWrapper>} />
                            </Routes>
                        </AnimatePresence>
                    </Suspense>
                    </ErrorBoundary>
                </div>
                {!isMapPage && <Footer />}
            </div>
            <CompareBar />
            <ChatWidget />
        </div>
    );
}

// BASE_URL is '/' at a domain root and '/Godavari_atlas/' on GitHub Pages.
// Without passing it as the router basename, every navigation resolves against
// the wrong root and 404s on a subpath deploy.
export default function App() {
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <LangProvider>
                <CompareProvider>
                    <AppContent />
                </CompareProvider>
            </LangProvider>
        </BrowserRouter>
    );
}
