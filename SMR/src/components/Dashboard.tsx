import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sidebar } from './Sidebar';
import { ResearchInput } from './ResearchInput';
import { FileUploader } from './FileUploader';
import { ReportCard } from './ReportCard';
import { CreditCounter } from './CreditCounter';
import { BillingPage } from './BillingPage';
import { AdminDashboard } from './AdminDashboard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import { FileText, Clock, TrendingUp, Settings, Shield } from 'lucide-react';
import { useAppStore } from '../lib/store';
import { useFileUploadMutation, useGenerateReportMutation } from '../lib/queries';
import { toast } from 'sonner';

interface DashboardProps {
  onNavigateToReport: (reportId: string) => void;
  onLogout: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export function Dashboard({ onNavigateToReport, onLogout, darkMode, onToggleDarkMode }: DashboardProps) {
  const {
    currentPage,
    setCurrentPage,
    user,
    reports,
    isGeneratingReport,
    isUploadingFiles,
    setSelectedReportId
  } = useAppStore();

  const [currentView, setCurrentView] = useState<'home' | 'reports' | 'billing' | 'settings' | 'admin'>('home');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const fileUploadMutation = useFileUploadMutation();
  const generateReportMutation = useGenerateReportMutation();

  // Handle current page changes from store
  useEffect(() => {
    if (currentPage === 'billing') {
      setCurrentView('billing');
    } else if (currentPage === 'admin') {
      setCurrentView('admin');
    }
  }, [currentPage]);

  const userCredits = {
    total: user?.credits || 0,
    used: Math.max(0, (user?.credits || 0) - reports.length),
    remaining: user?.credits || 0
  };

  const handleGenerateReport = (question: string) => {
    if (!user || user.credits <= 0) {
      toast.error('Insufficient credits. Please purchase more credits.');
      setCurrentView('billing');
      return;
    }

    if (uploadedFiles.length === 0) {
      toast.error('Please upload at least one file to generate a report.');
      return;
    }

    generateReportMutation.mutate({
      question,
      files: uploadedFiles
    });

    // Clear uploaded files after submission
    setUploadedFiles([]);
  };

  const handleFileUpload = async (files: File[]) => {
    for (const file of files) {
      try {
        await fileUploadMutation.mutateAsync(file);
        setUploadedFiles(prev => [...prev, file]);
      } catch (error) {
        console.error('File upload failed:', error);
      }
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'billing':
        return (
          <BillingPage onBack={() => setCurrentView('home')} />
        );
      
      case 'admin':
        return (
          <AdminDashboard onBack={() => setCurrentView('home')} />
        );

      case 'home':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm">Total Reports</CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl">{reports.length}</div>
                    <p className="text-xs text-muted-foreground">
                      +{Math.floor(reports.length * 0.3)} from last month
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm">Credits Available</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl">{user?.credits || 0}</div>
                    <p className="text-xs text-muted-foreground">
                      {reports.length} used this month
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm">Avg. Response Time</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl">2.3m</div>
                    <p className="text-xs text-muted-foreground">
                      15% faster than average
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>
                    Access advanced research features
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <Button 
                      variant="outline" 
                      className="h-20 flex-col gap-2"
                      onClick={() => setCurrentPage('upload')}
                    >
                      <FileText size={20} />
                      <span className="text-xs">Upload Files</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-20 flex-col gap-2"
                      onClick={() => setCurrentPage('results')}
                    >
                      <TrendingUp size={20} />
                      <span className="text-xs">View Results</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-20 flex-col gap-2"
                      onClick={() => setCurrentPage('saved')}
                    >
                      <FileText size={20} />
                      <span className="text-xs">Saved Items</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-20 flex-col gap-2"
                      onClick={() => setCurrentPage('settings')}
                    >
                      <Settings size={20} />
                      <span className="text-xs">Settings</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Research Input */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Start New Research</CardTitle>
                  <CardDescription>
                    Ask a research question and get AI-powered insights with citations
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ResearchInput 
                    onSubmit={handleGenerateReport}
                    isLoading={isGeneratingReport}
                  />
                  <FileUploader 
                    onFileUpload={handleFileUpload}
                    uploadedFiles={uploadedFiles}
                    onRemoveFile={(index) => {
                      setUploadedFiles(prev => prev.filter((_, i) => i !== index));
                    }}
                    isUploading={isUploadingFiles}
                  />
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Reports */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Recent Reports</CardTitle>
                    <CardDescription>Your latest research findings</CardDescription>
                  </div>
                  <Button variant="outline" onClick={() => setCurrentView('reports')}>
                    View All
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reports.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        No reports yet. Start by asking a research question above.
                      </div>
                    ) : (
                      reports.slice(0, 3).map((report, index) => (
                        <motion.div
                          key={report.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 + index * 0.1 }}
                        >
                          <ReportCard
                            report={report}
                            onClick={() => {
                              setSelectedReportId(report.id);
                              onNavigateToReport(report.id);
                            }}
                          />
                        </motion.div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        );
      
      case 'reports':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2>My Reports</h2>
                <p className="text-muted-foreground">All your research reports in one place</p>
              </div>
              <Badge variant="secondary">{reports.length} total</Badge>
            </div>
            
            <div className="grid gap-4">
              {reports.length === 0 ? (
                <Card>
                  <CardContent className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">No reports yet</h3>
                      <p className="text-muted-foreground mb-4">
                        Start your first research by asking a question on the home page
                      </p>
                      <Button onClick={() => setCurrentView('home')}>
                        Create First Report
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                reports.map((report, index) => (
                  <motion.div
                    key={report.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ReportCard
                      report={report}
                      onClick={() => {
                        setSelectedReportId(report.id);
                        onNavigateToReport(report.id);
                      }}
                      detailed
                    />
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        );
      
      case 'settings':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div>
              <h2>Profile & Settings</h2>
              <p className="text-muted-foreground">Manage your account preferences</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Account Information
                  </CardTitle>
                  <CardDescription>Your profile details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Name</label>
                    <p className="text-muted-foreground">{user?.name || 'Not set'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <p className="text-muted-foreground">{user?.email || 'Not set'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Role</label>
                    <Badge variant={user?.role === 'admin' ? 'default' : 'secondary'}>
                      {user?.role || 'User'}
                    </Badge>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Credits</label>
                    <p className="text-muted-foreground">{user?.credits || 0} credits available</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Preferences</CardTitle>
                  <CardDescription>Customize your experience</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium">Dark Mode</label>
                      <p className="text-sm text-muted-foreground">Toggle dark/light theme</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={onToggleDarkMode}
                    >
                      {darkMode ? 'Light' : 'Dark'}
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium">Email Notifications</label>
                      <p className="text-sm text-muted-foreground">Receive report completion emails</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Configure
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {user?.role === 'admin' && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Admin Actions
                    </CardTitle>
                    <CardDescription>Administrative functions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      className="w-full"
                      onClick={() => setCurrentView('admin')}
                    >
                      Open Admin Dashboard
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </motion.div>
        );
      
      default:
        return null;
    }
  };

  // Handle page navigation from sidebar
  const handleViewChange = (view: typeof currentView) => {
    setCurrentView(view);
    if (view === 'billing') {
      setCurrentPage('billing');
    } else if (view === 'admin') {
      setCurrentPage('admin');
    }
  };

  // Redirect to billing or admin pages if needed
  if (currentView === 'billing') {
    return renderContent();
  }
  
  if (currentView === 'admin' && user?.role === 'admin') {
    return renderContent();
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        currentView={currentView}
        onViewChange={handleViewChange}
        onLogout={onLogout}
        darkMode={darkMode}
        onToggleDarkMode={onToggleDarkMode}
        userCredits={userCredits}
        user={user}
      />
      
      <main className="flex-1 overflow-auto">
        <div className="p-4 md:p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}