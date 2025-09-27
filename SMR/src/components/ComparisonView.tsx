import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './ui/resizable';
import { X, ArrowLeftRight, Download, Copy, BookOpen, ExternalLink, Maximize2 } from 'lucide-react';
import { Citation } from './CitationManager';
import { toast } from 'sonner@2.0.3';

interface ComparisonItem {
  id: string;
  title: string;
  content: string;
  citations: Citation[];
  metadata: {
    wordCount: number;
    citationCount: number;
    credibilityScore: number;
    keyTopics: string[];
    lastUpdated: string;
  };
}

interface ComparisonViewProps {
  items: ComparisonItem[];
  onClose: () => void;
  onRemoveItem: (itemId: string) => void;
  onExportComparison: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function ComparisonView({
  items,
  onClose,
  onRemoveItem,
  onExportComparison,
  isFullscreen,
  onToggleFullscreen
}: ComparisonViewProps) {
  const [selectedCitations, setSelectedCitations] = useState<string[]>([]);
  const [highlightOverlaps, setHighlightOverlaps] = useState(true);

  // Find overlapping citations between items
  const findOverlappingCitations = useMemo(() => {
    if (items.length < 2) return [];
    
    const overlaps: { citationId: string; itemIds: string[]; citation: Citation }[] = [];
    const citationMap = new Map<string, { citation: Citation; itemIds: string[] }>();

    // Build citation map
    items.forEach(item => {
      item.citations.forEach(citation => {
        const key = `${citation.title}-${citation.authors.join(',')}-${citation.year}`;
        if (citationMap.has(key)) {
          citationMap.get(key)!.itemIds.push(item.id);
        } else {
          citationMap.set(key, { citation, itemIds: [item.id] });
        }
      });
    });

    // Find overlaps (citations appearing in multiple items)
    citationMap.forEach(({ citation, itemIds }) => {
      if (itemIds.length > 1) {
        overlaps.push({
          citationId: citation.id,
          itemIds,
          citation
        });
      }
    });

    return overlaps;
  }, [items]);

  const overlappingCitations = findOverlappingCitations;

  const getCredibilityColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200';
    return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-200';
  };

  const copyComparison = useCallback(() => {
    const comparisonText = items.map(item => 
      `## ${item.title}\n\n${item.content}\n\n**Citations (${item.citations.length}):**\n${item.citations.map(c => `- ${c.title} (${c.year})`).join('\n')}\n\n`
    ).join('\n');
    
    navigator.clipboard.writeText(comparisonText);
    toast.success('Comparison copied to clipboard');
  }, [items]);

  if (items.length === 0) {
    return (
      <Card className="p-8 text-center">
        <ArrowLeftRight size={48} className="mx-auto mb-4 text-muted-foreground" />
        <h3 className="text-lg font-semibold mb-2">No Items to Compare</h3>
        <p className="text-muted-foreground">Add research reports or papers to start comparing them side-by-side.</p>
      </Card>
    );
  }

  return (
    <div className={`${isFullscreen ? 'fixed inset-0 z-50 bg-background' : ''}`}>
      <Card className={`${isFullscreen ? 'h-full rounded-none border-0' : ''} border`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-3">
            <ArrowLeftRight size={20} className="text-primary" />
            <h2 className="font-semibold text-lg">Comparison View</h2>
            <Badge variant="secondary">
              {items.length} items
            </Badge>
            {overlappingCitations.length > 0 && (
              <Badge variant="outline" className="border-orange-500 text-orange-600">
                {overlappingCitations.length} overlapping citations
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setHighlightOverlaps(!highlightOverlaps)}
              className={highlightOverlaps ? 'bg-primary text-primary-foreground' : ''}
            >
              Highlight Overlaps
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={copyComparison}
              className="gap-2"
            >
              <Copy size={16} />
              Copy
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onExportComparison}
              className="gap-2"
            >
              <Download size={16} />
              Export
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onToggleFullscreen}
              className="gap-2"
            >
              <Maximize2 size={16} />
              {isFullscreen ? 'Exit' : 'Fullscreen'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
            >
              <X size={16} />
            </Button>
          </div>
        </div>

        {/* Comparison Content */}
        <div className={`${isFullscreen ? 'h-[calc(100%-73px)]' : 'h-[600px]'}`}>
          <ResizablePanelGroup direction="horizontal" className="h-full">
            {items.map((item, index) => (
              <React.Fragment key={item.id}>
                <ResizablePanel defaultSize={100 / items.length} minSize={20}>
                  <div className="h-full flex flex-col">
                    {/* Item Header */}
                    <div className="p-4 border-b bg-muted/50">
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h3 className="font-medium text-sm leading-tight">{item.title}</h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onRemoveItem(item.id)}
                          className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
                        >
                          <X size={14} />
                        </Button>
                      </div>

                      {/* Metadata */}
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="space-y-1">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Words:</span>
                            <span>{item.metadata.wordCount.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Citations:</span>
                            <span>{item.metadata.citationCount}</span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Quality:</span>
                            <Badge variant="outline" className={`text-xs ${getCredibilityColor(item.metadata.credibilityScore)}`}>
                              {item.metadata.credibilityScore}%
                            </Badge>
                          </div>
                        </div>
                      </div>

                      {/* Key Topics */}
                      <div className="mt-3">
                        <div className="text-xs text-muted-foreground mb-1">Key Topics:</div>
                        <div className="flex flex-wrap gap-1">
                          {item.metadata.keyTopics.slice(0, 3).map(topic => (
                            <Badge key={topic} variant="outline" className="text-xs px-1 py-0">
                              {topic}
                            </Badge>
                          ))}
                          {item.metadata.keyTopics.length > 3 && (
                            <Badge variant="outline" className="text-xs px-1 py-0">
                              +{item.metadata.keyTopics.length - 3}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Item Content */}
                    <ScrollArea className="flex-1 p-4">
                      <div className="prose prose-sm max-w-none dark:prose-invert">
                        <div className="whitespace-pre-wrap leading-relaxed">
                          {item.content}
                        </div>
                      </div>
                    </ScrollArea>

                    {/* Citations Section */}
                    <div className="border-t bg-muted/30">
                      <div className="p-3">
                        <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                          <BookOpen size={14} />
                          Citations ({item.citations.length})
                        </h4>
                        <ScrollArea className="max-h-32">
                          <div className="space-y-2">
                            {item.citations.slice(0, 5).map(citation => {
                              const isOverlapping = overlappingCitations.some(o => o.citationId === citation.id);
                              return (
                                <div
                                  key={citation.id}
                                  className={`text-xs p-2 rounded border ${
                                    highlightOverlaps && isOverlapping
                                      ? 'bg-orange-50 border-orange-200 dark:bg-orange-950 dark:border-orange-800'
                                      : 'bg-background'
                                  }`}
                                >
                                  <div className="font-medium truncate">{citation.title}</div>
                                  <div className="text-muted-foreground">
                                    {citation.authors.slice(0, 2).join(', ')}
                                    {citation.authors.length > 2 && ' et al.'} ({citation.year})
                                  </div>
                                  {isOverlapping && highlightOverlaps && (
                                    <Badge variant="outline" className="mt-1 text-xs border-orange-500 text-orange-600">
                                      Shared
                                    </Badge>
                                  )}
                                </div>
                              );
                            })}
                            {item.citations.length > 5 && (
                              <div className="text-xs text-muted-foreground text-center py-1">
                                +{item.citations.length - 5} more citations
                              </div>
                            )}
                          </div>
                        </ScrollArea>
                      </div>
                    </div>
                  </div>
                </ResizablePanel>
                {index < items.length - 1 && <ResizableHandle withHandle />}
              </React.Fragment>
            ))}
          </ResizablePanelGroup>
        </div>

        {/* Overlapping Citations Summary */}
        {overlappingCitations.length > 0 && (
          <div className="border-t p-4 bg-orange-50 dark:bg-orange-950">
            <h4 className="font-medium text-sm mb-2 text-orange-800 dark:text-orange-200">
              Overlapping Citations ({overlappingCitations.length})
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {overlappingCitations.slice(0, 4).map(overlap => (
                <div key={overlap.citationId} className="text-xs">
                  <div className="font-medium text-orange-900 dark:text-orange-100">
                    {overlap.citation.title}
                  </div>
                  <div className="text-orange-700 dark:text-orange-300">
                    Referenced by {overlap.itemIds.length} items
                  </div>
                </div>
              ))}
              {overlappingCitations.length > 4 && (
                <div className="text-xs text-orange-700 dark:text-orange-300">
                  +{overlappingCitations.length - 4} more overlapping citations
                </div>
              )}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}