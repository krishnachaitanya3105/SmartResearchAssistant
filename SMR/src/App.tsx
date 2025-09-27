import React, { useState, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'motion/react';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { ReportPage } from './components/ReportPage';
import { BillingPage } from './components/BillingPage';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import { OnboardingFlow } from './components/OnboardingFlow';
import { ResearchResultsPage } from './components/ResearchResultsPage';
import { SavedItemsPage } from './components/SavedItemsPage';
import { NavigationBar } from './components/NavigationBar';
import { EnhancedFileUploader } from './components/EnhancedFileUploader';
import { SettingsPage } from './components/SettingsPage';
import { Toaster } from './components/ui/sonner';
import { useAppStore } from './lib/store';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 300000, // 5 minutes
    },
  },
});

function AppContent() {
  const {
    currentPage,
    setCurrentPage,
    isAuthenticated,
    selectedReportId,
    setSelectedReportId,
    darkMode,
    setDarkMode,
    showOnboarding,
    setShowOnboarding,
    logout,
    user,
    unreadNotificationCount
  } = useAppStore();
  
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Initialize dark mode from store on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement.classList.toggle('dark', darkMode);
    }
  }, [darkMode]);

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    if (!showOnboarding) {
      setCurrentPage('dashboard');
    }
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    logout();
    setCurrentPage('landing');
  };

  const navigateToReport = (reportId: string) => {
    setSelectedReportId(reportId);
    setCurrentPage('report');
  };

  const navigateToDashboard = () => {
    setCurrentPage('dashboard');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const renderCurrentPage = () => {
    // Show navigation bar for authenticated users (except landing page)
    const showNavigation = isAuthenticated && currentPage !== 'landing';

    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage
            onGetStarted={() => {
              if (isAuthenticated) {
                setCurrentPage('dashboard');
              } else {
                setShowAuthModal(true);
              }
            }}
            onLogin={() => setShowAuthModal(true)}
            isAuthenticated={isAuthenticated}
            onLogout={handleLogout}
            darkMode={darkMode}
            onToggleDarkMode={toggleDarkMode}
          />
        );
      case 'dashboard':
        return (
          <>
            {showNavigation && (
              <NavigationBar
                currentPage={currentPage}
                onNavigate={setCurrentPage}
                darkMode={darkMode}
                onToggleDarkMode={toggleDarkMode}
                user={user}
                onLogout={handleLogout}
                notificationCount={unreadNotificationCount}
                creditCount={user?.credits || 0}
              />
            )}
            <Dashboard
              onNavigateToReport={navigateToReport}
              onLogout={handleLogout}
              darkMode={darkMode}
              onToggleDarkMode={toggleDarkMode}
            />
          </>
        );
      case 'upload':
        return (
          <>
            {showNavigation && (
              <NavigationBar
                currentPage={currentPage}
                onNavigate={setCurrentPage}
                darkMode={darkMode}
                onToggleDarkMode={toggleDarkMode}
                user={user}
                onLogout={handleLogout}
                notificationCount={unreadNotificationCount}
                creditCount={user?.credits || 0}
              />
            )}
            <div className="min-h-screen bg-background">
              <div className="max-w-4xl mx-auto px-6 py-8">
                <div className="mb-8">
                  <h1 className="text-2xl font-semibold mb-2">Upload Research Files</h1>
                  <p className="text-muted-foreground">
                    Upload PDF, Word, or text files to analyze and extract research insights.
                  </p>
                </div>
                <EnhancedFileUploader
                  onFilesAnalyzed={(files) => {
                    console.log('Files analyzed:', files);
                    // Navigate to results after files are processed
                    setCurrentPage('results');
                  }}
                />
              </div>
            </div>
          </>
        );
      case 'results':
        return (
          <>
            {showNavigation && (
              <NavigationBar
                currentPage={currentPage}
                onNavigate={setCurrentPage}
                darkMode={darkMode}
                onToggleDarkMode={toggleDarkMode}
                user={user}
                onLogout={handleLogout}
                notificationCount={unreadNotificationCount}
                creditCount={user?.credits || 0}
              />
            )}
            <ResearchResultsPage
              onBack={() => setCurrentPage('dashboard')}
              darkMode={darkMode}
              onToggleDarkMode={toggleDarkMode}
            />
          </>
        );
      case 'saved':
        return (
          <>
            {showNavigation && (
              <NavigationBar
                currentPage={currentPage}
                onNavigate={setCurrentPage}
                darkMode={darkMode}
                onToggleDarkMode={toggleDarkMode}
                user={user}
                onLogout={handleLogout}
                notificationCount={unreadNotificationCount}
                creditCount={user?.credits || 0}
              />
            )}
            <SavedItemsPage
              onBack={() => setCurrentPage('dashboard')}
            />
          </>
        );
      case 'settings':
        return (
          <>
            {showNavigation && (
              <NavigationBar
                currentPage={currentPage}
                onNavigate={setCurrentPage}
                darkMode={darkMode}
                onToggleDarkMode={toggleDarkMode}
                user={user}
                onLogout={handleLogout}
                notificationCount={unreadNotificationCount}
                creditCount={user?.credits || 0}
              />
            )}
            <SettingsPage
              onBack={() => setCurrentPage('dashboard')}
              user={user}
              darkMode={darkMode}
              onToggleDarkMode={toggleDarkMode}
            />
          </>
        );
      case 'report':
        return (
          <>
            {showNavigation && (
              <NavigationBar
                currentPage={currentPage}
                onNavigate={setCurrentPage}
                darkMode={darkMode}
                onToggleDarkMode={toggleDarkMode}
                user={user}
                onLogout={handleLogout}
                notificationCount={unreadNotificationCount}
                creditCount={user?.credits || 0}
              />
            )}
            <ReportPage
              reportId={selectedReportId}
              onBackToDashboard={navigateToDashboard}
              onLogout={handleLogout}
              darkMode={darkMode}
              onToggleDarkMode={toggleDarkMode}
            />
          </>
        );
      case 'billing':
        return (
          <>
            {showNavigation && (
              <NavigationBar
                currentPage={currentPage}
                onNavigate={setCurrentPage}
                darkMode={darkMode}
                onToggleDarkMode={toggleDarkMode}
                user={user}
                onLogout={handleLogout}
                notificationCount={unreadNotificationCount}
                creditCount={user?.credits || 0}
              />
            )}
            <BillingPage
              onBack={navigateToDashboard}
            />
          </>
        );
      case 'admin':
        return user?.role === 'admin' ? (
          <>
            {showNavigation && (
              <NavigationBar
                currentPage={currentPage}
                onNavigate={setCurrentPage}
                darkMode={darkMode}
                onToggleDarkMode={toggleDarkMode}
                user={user}
                onLogout={handleLogout}
                notificationCount={unreadNotificationCount}
                creditCount={user?.credits || 0}
              />
            )}
            <AdminDashboard
              onBack={navigateToDashboard}
            />
          </>
        ) : (
          // Redirect non-admin users
          <>
            {showNavigation && (
              <NavigationBar
                currentPage={currentPage}
                onNavigate={setCurrentPage}
                darkMode={darkMode}
                onToggleDarkMode={toggleDarkMode}
                user={user}
                onLogout={handleLogout}
                notificationCount={unreadNotificationCount}
                creditCount={user?.credits || 0}
              />
            )}
            <Dashboard
              onNavigateToReport={navigateToReport}
              onLogout={handleLogout}
              darkMode={darkMode}
              onToggleDarkMode={toggleDarkMode}
            />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderCurrentPage()}
        </motion.div>
      </AnimatePresence>
      
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onAuth={handleAuthSuccess}
        />
      )}

      {showOnboarding && isAuthenticated && (
        <OnboardingFlow onComplete={handleOnboardingComplete} />
      )}
      
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}