import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Skeleton } from './ui/skeleton';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { 
  ArrowLeft, 
  Download, 
  Share2, 
  Copy,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  FileText,
  Clock,
  Wifi,
  CheckCircle,
  Sun,
  Moon,
  LogOut,
  AlertCircle
} from 'lucide-react';
import { useReportQuery } from '../lib/queries';
import { useAppStore } from '../lib/store';
import { toast } from 'sonner';

interface ReportPageProps {
  reportId: string | null;
  onBackToDashboard: () => void;
  onLogout: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export function ReportPage({ reportId, onBackToDashboard, onLogout, darkMode, onToggleDarkMode }: ReportPageProps) {
  const [citationsOpen, setCitationsOpen] = useState(false);
  const { user } = useAppStore();
  
  const { data: report, isLoading, error } = useReportQuery(reportId);

  // Mock data as fallback
  const mockReport = {
    id: reportId || '1',
    title: 'AI in Healthcare Market Analysis',
    question: 'What are the current trends in AI healthcare applications and their market impact?',
    createdAt: '2024-01-15',
    status: 'completed' as const,
    hasLiveData: true,
    creditsUsed: 1,
    summary: [
      'AI healthcare market is experiencing rapid growth with a projected CAGR of 45.2% from 2023-2030',
      'Diagnostic imaging AI shows the highest adoption rate at 67% among healthcare providers',
      'Key players include Google Health, IBM Watson Health, and emerging startups like PathAI',
      'Regulatory challenges remain a significant barrier, with FDA approval times averaging 18 months'
    ],
    insights: {
      marketSize: 'The global AI in healthcare market was valued at $15.1 billion in 2022 and is expected to reach $148.4 billion by 2029, representing a compound annual growth rate (CAGR) of 45.2%. This growth is driven by increasing healthcare costs, growing geriatric population, and the need for improved healthcare delivery.',
      keyTrends: 'Several key trends are shaping the AI healthcare landscape: 1) Diagnostic imaging AI is leading adoption with 67% of healthcare providers implementing some form of AI-powered imaging analysis. 2) Natural language processing for clinical documentation is gaining traction, with 34% adoption rate. 3) Predictive analytics for patient outcomes is emerging as a high-value application.',
      challenges: 'Despite rapid growth, the industry faces significant challenges including regulatory hurdles, data privacy concerns, and integration complexities. The FDA approval process for AI medical devices averages 18 months, creating barriers for rapid innovation deployment.',
      opportunities: 'Major opportunities exist in personalized medicine, remote patient monitoring, and drug discovery. The COVID-19 pandemic has accelerated adoption of telemedicine and remote monitoring solutions, creating new market segments worth an estimated $29.1 billion by 2025.'
    },
    citations: [
      {
        id: '1',
        title: 'Global AI in Healthcare Market Report 2023',
        source: 'McKinsey & Company',
        url: 'https://mckinsey.com/ai-healthcare-2023',
        type: 'Report',
        date: '2023-12-15',
        relevance: 'High'
      },
      {
        id: '2',
        title: 'FDA Guidance on AI/ML-Based Medical Device Software',
        source: 'U.S. Food and Drug Administration',
        url: 'https://fda.gov/ai-ml-guidance',
        type: 'Regulatory',
        date: '2023-10-22',
        relevance: 'High'
      },
      {
        id: '3',
        title: 'Healthcare AI Adoption Survey 2023',
        source: 'American Medical Association',
        url: 'https://ama-assn.org/ai-survey-2023',
        type: 'Survey',
        date: '2023-11-08',
        relevance: 'Medium'
      },
      {
        id: '4',
        title: 'Artificial Intelligence in Medical Imaging: Current Applications and Future Prospects',
        source: 'Nature Medicine',
        url: 'https://nature.com/articles/ai-medical-imaging',
        type: 'Research Paper',
        date: '2023-09-30',
        relevance: 'High'
      }
    ]
  };

  // Use actual report data if available, fallback to mock data
  const reportData = report || mockReport;

  const handleDownloadPDF = () => {
    toast.success('PDF download started');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Report link copied to clipboard');
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Text copied to clipboard');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getRelevanceBadgeColor = (relevance: string) => {
    switch (relevance.toLowerCase()) {
      case 'high':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      case 'low':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300';
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Error Loading Report</h3>
            <p className="text-muted-foreground mb-4">
              Unable to load the report. Please try again later.
            </p>
            <Button onClick={onBackToDashboard}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header Skeleton */}
        <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" onClick={onBackToDashboard}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
                <Skeleton className="h-6 w-48" />
              </div>
              <div className="flex items-center gap-2">
                <Skeleton className="h-9 w-24" />
                <Skeleton className="h-9 w-24" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Skeleton */}
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <div className="flex gap-2">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-16" />
              </div>
            </div>
            
            <div className="space-y-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-6 w-40" />
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-5/6" />
                      <Skeleton className="h-4 w-4/5" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-background"
    >
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBackToDashboard}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <Separator orientation="vertical" className="h-6" />
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">Report</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={handleShare}>
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button onClick={handleDownloadPDF}>
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
              
              <Separator orientation="vertical" className="h-6" />
              
              <Button variant="ghost" size="icon" onClick={onToggleDarkMode}>
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={onLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-4xl">
        {/* Report Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
              <CheckCircle className="h-3 w-3 mr-1" />
              Completed
            </Badge>
            {reportData.hasLiveData && (
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
                <Wifi className="h-3 w-3 mr-1" />
                Live Data
              </Badge>
            )}
            <Badge variant="outline">{reportData.creditsUsed} Credit</Badge>
          </div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-4"
          >
            {reportData.title}
          </motion.h1>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              Generated on {formatDate(reportData.createdAt)}
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-muted/30">
              <CardContent className="p-4">
                <h3 className="mb-2">Research Question</h3>
                <p className="text-muted-foreground italic">"{reportData.question}"</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Summary Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                Key Takeaways
              </CardTitle>
              <CardDescription>
                Quick summary of the most important findings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {reportData.summary.map((item, index) => (
                  <motion.li 
                    key={index} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>{item}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => handleCopyText(item)}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </motion.li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Detailed Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Detailed Insights</CardTitle>
              <CardDescription>
                Comprehensive analysis based on your research question and uploaded documents
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {reportData.content ? (
                <div className="prose dark:prose-invert max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                    {reportData.content}
                  </pre>
                </div>
              ) : (
                <>
                  <div>
                    <h3 className="mb-3">Market Size & Growth</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {reportData.insights?.marketSize}
                    </p>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h3 className="mb-3">Key Trends</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {reportData.insights?.keyTrends}
                    </p>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h3 className="mb-3">Challenges</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {reportData.insights?.challenges}
                    </p>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h3 className="mb-3">Future Opportunities</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {reportData.insights?.opportunities}
                    </p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Citations & References */}
        <Card className="mb-8">
          <Collapsible open={citationsOpen} onOpenChange={setCitationsOpen}>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <ExternalLink className="h-5 w-5 text-blue-500" />
                      Citations & References
                    </CardTitle>
                    <CardDescription>
                      {reportData.citations?.length || 0} sources used in this analysis
                    </CardDescription>
                  </div>
                  {citationsOpen ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </div>
              </CardHeader>
            </CollapsibleTrigger>
            
            <CollapsibleContent>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  {reportData.citations?.map((citation, index) => (
                    <div key={citation.id} className="border rounded-lg p-4 hover:bg-muted/30 transition-colors">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm font-medium">#{index + 1}</span>
                            <Badge 
                              variant="secondary" 
                              className={`text-xs ${getRelevanceBadgeColor(citation.relevance)}`}
                            >
                              {citation.relevance} Relevance
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {citation.type}
                            </Badge>
                          </div>
                          
                          <h4 className="mb-1 line-clamp-2">{citation.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{citation.source}</p>
                          <p className="text-xs text-muted-foreground">
                            Published: {formatDate(citation.date)}
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => window.open(citation.url, '_blank')}
                          >
                            <ExternalLink className="h-3 w-3 mr-1" />
                            View
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopyText(citation.url)}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </CollapsibleContent>
          </Collapsible>
        </Card>

        {/* Live Data Status */}
        {reportData.hasLiveData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
          >
            <Card className="border-green-200 dark:border-green-800">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <div>
                    <p className="text-sm">
                      This report includes live data sources that are automatically updated.
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Last updated: 2 minutes ago • Next update: in 28 minutes
                    </p>
                  </div>
                  <Button variant="outline" size="sm" className="ml-auto">
                    Refresh Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}