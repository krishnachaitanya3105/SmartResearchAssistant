import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  FileText, 
  Clock, 
  ExternalLink, 
  Download, 
  Loader2,
  Wifi,
  WifiOff
} from 'lucide-react';

interface Report {
  id: string;
  title: string;
  question: string;
  summary: string;
  createdAt: string;
  status: 'completed' | 'processing';
  hasLiveData: boolean;
  creditsUsed: number;
}

interface ReportCardProps {
  report: Report;
  onClick: () => void;
  detailed?: boolean;
}

export function ReportCard({ report, onClick, detailed = false }: ReportCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300';
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer group" onClick={onClick}>
      <CardHeader className={`${detailed ? 'pb-3' : 'pb-2'}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base line-clamp-2 group-hover:text-primary transition-colors">
              {report.title}
            </CardTitle>
            {detailed && (
              <CardDescription className="mt-1 line-clamp-2">
                {report.question}
              </CardDescription>
            )}
          </div>
          
          <div className="flex items-center gap-2 flex-shrink-0">
            {report.hasLiveData ? (
              <div className="flex items-center gap-1">
                <Wifi className="h-3 w-3 text-green-500" />
                <span className="text-xs text-muted-foreground">Live</span>
              </div>
            ) : (
              <div className="flex items-center gap-1">
                <WifiOff className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Static</span>
              </div>
            )}
            
            <Badge 
              variant="secondary" 
              className={`text-xs ${getStatusColor(report.status)}`}
            >
              {report.status === 'processing' && (
                <Loader2 className="h-3 w-3 mr-1 animate-spin" />
              )}
              {report.status === 'completed' ? 'Complete' : 'Processing'}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {report.summary}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatDate(report.createdAt)}
            </div>
            <div className="flex items-center gap-1">
              <FileText className="h-3 w-3" />
              {report.creditsUsed} credit{report.creditsUsed !== 1 ? 's' : ''}
            </div>
          </div>
          
          {detailed && report.status === 'completed' && (
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                <Download className="h-3 w-3 mr-1" />
                PDF
              </Button>
              <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                <ExternalLink className="h-3 w-3 mr-1" />
                View
              </Button>
            </div>
          )}
        </div>
        
        {report.hasLiveData && report.status === 'completed' && (
          <div className="mt-3 p-2 bg-green-50 dark:bg-green-900/10 rounded-md border border-green-200 dark:border-green-800">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs text-green-700 dark:text-green-300">
                Live sources connected • Last updated 2 mins ago
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}