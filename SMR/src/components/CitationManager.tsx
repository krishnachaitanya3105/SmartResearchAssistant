import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Copy, Download, BookOpen, ExternalLink } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export interface Citation {
  id: string;
  title: string;
  authors: string[];
  year: number;
  journal?: string;
  doi?: string;
  url?: string;
  pages?: string;
  volume?: string;
  issue?: string;
  publisher?: string;
  location?: string;
  type: 'journal' | 'book' | 'website' | 'conference' | 'thesis';
  credibility: 'high' | 'medium' | 'low';
  domain: string;
  isBookmarked: boolean;
  overlapping?: boolean;
  colorTag?: string;
}

interface CitationManagerProps {
  citations: Citation[];
  selectedFormat: 'APA' | 'MLA' | 'IEEE';
  onFormatChange: (format: 'APA' | 'MLA' | 'IEEE') => void;
  onBookmark: (citationId: string) => void;
  onExport: (citations: Citation[], format: string) => void;
  showOverlapping: boolean;
  onToggleOverlapping: () => void;
  className?: string;
}

export function CitationManager({
  citations,
  selectedFormat,
  onFormatChange,
  onBookmark,
  onExport,
  showOverlapping,
  onToggleOverlapping,
  className = ''
}: CitationManagerProps) {
  const [selectedCitations, setSelectedCitations] = useState<string[]>([]);

  const formatCitation = (citation: Citation, format: 'APA' | 'MLA' | 'IEEE'): string => {
    const authors = citation.authors.length > 0 ? citation.authors : ['Anonymous'];
    
    switch (format) {
      case 'APA':
        const apaAuthors = authors.length === 1 
          ? authors[0]
          : authors.length === 2
          ? `${authors[0]} & ${authors[1]}`
          : `${authors[0]} et al.`;
        
        if (citation.type === 'journal') {
          return `${apaAuthors} (${citation.year}). ${citation.title}. ${citation.journal}${citation.volume ? `, ${citation.volume}` : ''}${citation.issue ? `(${citation.issue})` : ''}${citation.pages ? `, ${citation.pages}` : ''}.${citation.doi ? ` https://doi.org/${citation.doi}` : ''}`;
        } else if (citation.type === 'website') {
          return `${apaAuthors} (${citation.year}). ${citation.title}. Retrieved from ${citation.url}`;
        } else {
          return `${apaAuthors} (${citation.year}). ${citation.title}. ${citation.publisher}${citation.location ? `, ${citation.location}` : ''}.`;
        }

      case 'MLA':
        const mlaAuthors = authors.length === 1
          ? authors[0]
          : authors.length === 2
          ? `${authors[0]} and ${authors[1]}`
          : `${authors[0]} et al.`;
        
        if (citation.type === 'journal') {
          return `${mlaAuthors}. "${citation.title}." ${citation.journal}${citation.volume ? ` ${citation.volume}` : ''}${citation.issue ? `.${citation.issue}` : ''} (${citation.year})${citation.pages ? `: ${citation.pages}` : ''}. Web.`;
        } else if (citation.type === 'website') {
          return `${mlaAuthors}. "${citation.title}." Web. ${citation.year}.`;
        } else {
          return `${mlaAuthors}. ${citation.title}. ${citation.publisher}, ${citation.year}. Print.`;
        }

      case 'IEEE':
        const ieeeAuthors = authors.length === 1
          ? authors[0]
          : authors.length === 2
          ? `${authors[0]} and ${authors[1]}`
          : `${authors[0]} et al.`;
        
        if (citation.type === 'journal') {
          return `${ieeeAuthors}, "${citation.title}," ${citation.journal}${citation.volume ? `, vol. ${citation.volume}` : ''}${citation.issue ? `, no. ${citation.issue}` : ''}${citation.pages ? `, pp. ${citation.pages}` : ''}, ${citation.year}.`;
        } else if (citation.type === 'website') {
          return `${ieeeAuthors}, "${citation.title}," [Online]. Available: ${citation.url}. [Accessed: ${citation.year}].`;
        } else {
          return `${ieeeAuthors}, ${citation.title}. ${citation.publisher}, ${citation.year}.`;
        }

      default:
        return citation.title;
    }
  };

  const handleCopyCitation = (citation: Citation) => {
    const formatted = formatCitation(citation, selectedFormat);
    navigator.clipboard.writeText(formatted);
    toast.success('Citation copied to clipboard');
  };

  const handleCopyAllSelected = () => {
    const formatted = selectedCitations
      .map(id => citations.find(c => c.id === id))
      .filter(Boolean)
      .map(citation => formatCitation(citation!, selectedFormat))
      .join('\n\n');
    
    navigator.clipboard.writeText(formatted);
    toast.success(`${selectedCitations.length} citations copied to clipboard`);
  };

  const toggleCitationSelection = (citationId: string) => {
    setSelectedCitations(prev =>
      prev.includes(citationId)
        ? prev.filter(id => id !== citationId)
        : [...prev, citationId]
    );
  };

  const getCredibilityColor = (credibility: Citation['credibility']) => {
    switch (credibility) {
      case 'high': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'low': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    }
  };

  const getOverlapColor = (colorTag?: string) => {
    if (!colorTag) return '';
    const colors = {
      red: 'border-l-red-500 bg-red-50 dark:bg-red-950',
      blue: 'border-l-blue-500 bg-blue-50 dark:bg-blue-950',
      green: 'border-l-green-500 bg-green-50 dark:bg-green-950',
      yellow: 'border-l-yellow-500 bg-yellow-50 dark:bg-yellow-950',
      purple: 'border-l-purple-500 bg-purple-50 dark:bg-purple-950',
    };
    return colors[colorTag as keyof typeof colors] || '';
  };

  const filteredCitations = showOverlapping 
    ? citations.filter(c => c.overlapping)
    : citations;

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex items-center gap-4">
          <Select value={selectedFormat} onValueChange={onFormatChange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="APA">APA</SelectItem>
              <SelectItem value="MLA">MLA</SelectItem>
              <SelectItem value="IEEE">IEEE</SelectItem>
            </SelectContent>
          </Select>
          
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleOverlapping}
            className={showOverlapping ? 'bg-primary text-primary-foreground' : ''}
          >
            {showOverlapping ? 'Show All' : 'Show Overlapping'}
          </Button>
        </div>

        <div className="flex items-center gap-2">
          {selectedCitations.length > 0 && (
            <>
              <span className="text-sm text-muted-foreground">
                {selectedCitations.length} selected
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyAllSelected}
                className="gap-2"
              >
                <Copy size={16} />
                Copy Selected
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onExport(
                  selectedCitations.map(id => citations.find(c => c.id === id)!).filter(Boolean),
                  selectedFormat
                )}
                className="gap-2"
              >
                <Download size={16} />
                Export
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Citations List */}
      <div className="space-y-4">
        {filteredCitations.map((citation, index) => (
          <motion.div
            key={citation.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className={`p-4 border-l-4 ${getOverlapColor(citation.colorTag)} ${
              selectedCitations.includes(citation.id) ? 'ring-2 ring-primary' : ''
            }`}>
              <div className="space-y-3">
                {/* Citation Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <input
                        type="checkbox"
                        checked={selectedCitations.includes(citation.id)}
                        onChange={() => toggleCitationSelection(citation.id)}
                        className="rounded"
                      />
                      <h3 className="font-medium text-lg">{citation.title}</h3>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <Badge variant="secondary" className={getCredibilityColor(citation.credibility)}>
                        {citation.credibility} credibility
                      </Badge>
                      <Badge variant="outline">{citation.type}</Badge>
                      <Badge variant="outline">{citation.domain}</Badge>
                      <span className="text-sm text-muted-foreground">
                        {citation.authors.join(', ')} ({citation.year})
                      </span>
                      {citation.overlapping && (
                        <Badge variant="outline" className="border-orange-500 text-orange-600">
                          Overlapping
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onBookmark(citation.id)}
                      className={citation.isBookmarked ? 'text-primary' : ''}
                    >
                      <BookOpen size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopyCitation(citation)}
                    >
                      <Copy size={16} />
                    </Button>
                    {citation.url && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => window.open(citation.url, '_blank')}
                      >
                        <ExternalLink size={16} />
                      </Button>
                    )}
                  </div>
                </div>

                {/* Formatted Citation */}
                <div className="bg-muted p-3 rounded-md">
                  <pre className="whitespace-pre-wrap text-sm font-mono">
                    {formatCitation(citation, selectedFormat)}
                  </pre>
                </div>

                {/* Additional Info */}
                {citation.journal && (
                  <div className="text-sm text-muted-foreground">
                    Published in: {citation.journal}
                    {citation.volume && ` Vol. ${citation.volume}`}
                    {citation.issue && ` Issue ${citation.issue}`}
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredCitations.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <BookOpen size={48} className="mx-auto mb-4 opacity-50" />
          <p>No citations found matching current filters</p>
        </div>
      )}
    </div>
  );
}