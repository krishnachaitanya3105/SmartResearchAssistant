import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { 
  FileText, 
  ArrowLeftRight, 
  Download, 
  BookOpen, 
  Filter, 
  Search,
  Grid,
  List,
  Eye,
  Plus,
  Sparkles,
  Settings,
  Moon,
  Sun
} from 'lucide-react';
import { CitationManager, Citation } from './CitationManager';
import { ResearchFilters, FilterOptions } from './ResearchFilters';
import { ComparisonView } from './ComparisonView';
import { AISummaryBox } from './AISummaryBox';
import { toast } from 'sonner@2.0.3';

interface ResearchResult {
  id: string;
  title: string;
  content: string;
  citations: Citation[];
  metadata: {
    wordCount: number;
    readingTime: number;
    lastUpdated: string;
    credibilityScore: number;
    keyTopics: string[];
  };
  isBookmarked: boolean;
}

interface ResearchResultsPageProps {
  onBack: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const ResearchResultsPage = React.memo(({ onBack, darkMode, onToggleDarkMode }: ResearchResultsPageProps) => {
  const [results, setResults] = useState<ResearchResult[]>([]);
  const [filteredResults, setFilteredResults] = useState<ResearchResult[]>([]);
  const [selectedFormat, setSelectedFormat] = useState<'APA' | 'MLA' | 'IEEE'>('APA');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [comparisonItems, setComparisonItems] = useState<any[]>([]);
  const [selectedResults, setSelectedResults] = useState<string[]>([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [distractionFreeMode, setDistractionFreeMode] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    search: '',
    yearRange: [2020, 2024],
    authors: [],
    domains: [],
    credibility: [],
    types: [],
    sortBy: 'relevance',
    sortOrder: 'desc'
  });

  // Mock data generation
  useEffect(() => {
    generateMockResults();
  }, []); // Empty dependency array to run only once

  const generateMockResults = () => {
    const mockCitations: Citation[] = [
      {
        id: '1',
        title: 'Machine Learning Applications in Healthcare: A Systematic Review',
        authors: ['Smith, J.', 'Johnson, M.', 'Williams, K.'],
        year: 2023,
        journal: 'Journal of Medical Informatics',
        doi: '10.1000/123456',
        type: 'journal',
        credibility: 'high',
        domain: 'healthcare.com',
        isBookmarked: false,
        volume: '45',
        issue: '3',
        pages: '123-145'
      },
      {
        id: '2',
        title: 'Artificial Intelligence Ethics: Current Frameworks and Future Directions',
        authors: ['Davis, L.', 'Brown, R.'],
        year: 2024,
        journal: 'AI Ethics Quarterly',
        doi: '10.1000/789012',
        type: 'journal',
        credibility: 'high',
        domain: 'aiethics.org',
        isBookmarked: true,
        volume: '12',
        issue: '1',
        pages: '67-89'
      },
      {
        id: '3',
        title: 'Deep Learning for Natural Language Processing',
        authors: ['Chen, W.', 'Kumar, S.', 'Thompson, A.'],
        year: 2023,
        publisher: 'Academic Press',
        type: 'book',
        credibility: 'medium',
        domain: 'academicpress.com',
        isBookmarked: false
      }
    ];

    const mockResults: ResearchResult[] = [
      {
        id: 'result-1',
        title: 'Comprehensive Analysis of AI in Healthcare Applications',
        content: `This comprehensive research analysis examines AI applications in healthcare. The study synthesizes findings from 47 peer-reviewed articles, focusing on machine learning algorithms and diagnostic accuracy. Key findings show AI-powered diagnostic tools demonstrate 89% accuracy rates across medical imaging applications.`,
        citations: mockCitations,
        metadata: {
          wordCount: 1247,
          readingTime: 5,
          lastUpdated: '2024-01-15',
          credibilityScore: 85,
          keyTopics: ['AI Healthcare', 'Machine Learning', 'Diagnostics', 'Implementation']
        },
        isBookmarked: false
      },
      {
        id: 'result-2',
        title: 'Ethical Frameworks for AI Development and Deployment',
        content: `This research explores contemporary ethical frameworks for AI development and deployment. The analysis identifies four primary ethical pillars: transparency, fairness, privacy, and accountability. Regulatory landscapes vary significantly across jurisdictions.`,
        citations: mockCitations.slice(1),
        metadata: {
          wordCount: 952,
          readingTime: 4,
          lastUpdated: '2024-01-20',
          credibilityScore: 92,
          keyTopics: ['AI Ethics', 'Regulatory Frameworks', 'Policy', 'Governance']
        },
        isBookmarked: true
      },
      {
        id: 'result-3',
        title: 'Natural Language Processing: Recent Advances and Applications',
        content: `This research examines recent advances in natural language processing (NLP) technologies and applications. The analysis covers transformer architectures, large language models, and conversational AI. Recent models demonstrate capabilities in text generation and language translation.`,
        citations: mockCitations.slice(2),
        metadata: {
          wordCount: 834,
          readingTime: 3,
          lastUpdated: '2024-01-25',
          credibilityScore: 78,
          keyTopics: ['NLP', 'Large Language Models', 'Transformers', 'Applications']
        },
        isBookmarked: false
      }
    ];

    setResults(mockResults);
    setFilteredResults(mockResults);
  };

  // Filter and sort results with debouncing
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      let filtered = [...results];

      // Apply search filter
      if (filters.search) {
        filtered = filtered.filter(result =>
          result.title.toLowerCase().includes(filters.search.toLowerCase()) ||
          result.content.toLowerCase().includes(filters.search.toLowerCase()) ||
          result.metadata.keyTopics.some(topic => 
            topic.toLowerCase().includes(filters.search.toLowerCase())
          )
        );
      }

      // Apply credibility filter
      if (filters.credibility.length > 0) {
        filtered = filtered.filter(result => {
          const score = result.metadata.credibilityScore;
          return filters.credibility.some(level => {
            if (level === 'high') return score >= 80;
            if (level === 'medium') return score >= 60 && score < 80;
            if (level === 'low') return score < 60;
            return false;
          });
        });
      }

      // Sort results
      filtered.sort((a, b) => {
        let aValue: any, bValue: any;
        
        switch (filters.sortBy) {
          case 'title':
            aValue = a.title;
            bValue = b.title;
            break;
          case 'credibility':
            aValue = a.metadata.credibilityScore;
            bValue = b.metadata.credibilityScore;
            break;
          case 'year':
            aValue = new Date(a.metadata.lastUpdated);
            bValue = new Date(b.metadata.lastUpdated);
            break;
          default:
            aValue = a.metadata.credibilityScore;
            bValue = b.metadata.credibilityScore;
        }

        if (filters.sortOrder === 'asc') {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });

      setFilteredResults(filtered);
    }, 300); // Debounce for 300ms

    return () => clearTimeout(timeoutId);
  }, [results, filters]);

  const handleBookmark = (resultId: string) => {
    setResults(prev => prev.map(result =>
      result.id === resultId ? { ...result, isBookmarked: !result.isBookmarked } : result
    ));
    toast.success('Bookmark updated');
  };

  const handleCitationBookmark = (citationId: string) => {
    setResults(prev => prev.map(result => ({
      ...result,
      citations: result.citations.map(citation =>
        citation.id === citationId ? { ...citation, isBookmarked: !citation.isBookmarked } : citation
      )
    })));
    toast.success('Citation bookmark updated');
  };

  const handleAddToComparison = (resultId: string) => {
    const result = results.find(r => r.id === resultId);
    if (result && !comparisonItems.find(item => item.id === resultId)) {
      setComparisonItems(prev => [...prev, {
        id: result.id,
        title: result.title,
        content: result.content,
        citations: result.citations,
        metadata: result.metadata
      }]);
      toast.success('Added to comparison');
    }
  };

  const handleRemoveFromComparison = (itemId: string) => {
    setComparisonItems(prev => prev.filter(item => item.id !== itemId));
  };

  const handleExportResults = () => {
    const selectedData = selectedResults.length > 0 
      ? filteredResults.filter(r => selectedResults.includes(r.id))
      : filteredResults;
    
    toast.success(`Exporting ${selectedData.length} results`);
  };

  const toggleResultSelection = (resultId: string) => {
    setSelectedResults(prev =>
      prev.includes(resultId)
        ? prev.filter(id => id !== resultId)
        : [...prev, resultId]
    );
  };

  const activeFilterCount = Object.values(filters).filter(value => {
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === 'string') return value !== '';
    return false;
  }).length;

  const allCitations = results.flatMap(result => result.citations);
  const availableAuthors = [...new Set(allCitations.flatMap(c => c.authors))];
  const availableDomains = [...new Set(allCitations.map(c => c.domain))];

  if (showComparison && comparisonItems.length > 0) {
    return (
      <ComparisonView
        items={comparisonItems}
        onClose={() => setShowComparison(false)}
        onRemoveItem={handleRemoveFromComparison}
        onExportComparison={() => toast.success('Comparison exported')}
        isFullscreen={isFullscreen}
        onToggleFullscreen={() => setIsFullscreen(!isFullscreen)}
      />
    );
  }

  return (
    <div className={`min-h-screen bg-background ${distractionFreeMode ? 'focus-mode' : ''}`}>
      {/* Header */}
      {!distractionFreeMode && (
        <div className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" onClick={onBack}>
                  <ArrowLeftRight size={20} className="mr-2" />
                  Back
                </Button>
                <div>
                  <h1 className="text-xl font-semibold">Research Results</h1>
                  <p className="text-sm text-muted-foreground">
                    {filteredResults.length} results found
                  </p>
                </div>
                {comparisonItems.length > 0 && (
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    {comparisonItems.length} in comparison
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setDistractionFreeMode(!distractionFreeMode)}
                  className="gap-2"
                >
                  <Eye size={16} />
                  {distractionFreeMode ? 'Exit Focus' : 'Focus Mode'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onToggleDarkMode}
                >
                  {darkMode ? <Sun size={16} /> : <Moon size={16} />}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className={showFilters ? 'bg-primary text-primary-foreground' : ''}
                >
                  <Filter size={16} className="mr-2" />
                  Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowComparison(true)}
                  disabled={comparisonItems.length === 0}
                  className="gap-2"
                >
                  <ArrowLeftRight size={16} />
                  Compare ({comparisonItems.length})
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleExportResults}
                  className="gap-2"
                >
                  <Download size={16} />
                  Export
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Filters Sidebar */}
          <AnimatePresence>
            {showFilters && !distractionFreeMode && (
              <motion.div
                initial={{ opacity: 0, x: -300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -300 }}
                className="col-span-3"
              >
                <ResearchFilters
                  filters={filters}
                  onFiltersChange={setFilters}
                  availableAuthors={availableAuthors}
                  availableDomains={availableDomains}
                  isExpanded={true}
                  onToggleExpanded={() => {}}
                  activeFilterCount={activeFilterCount}
                  onClearAll={() => setFilters({
                    search: '',
                    yearRange: [2020, 2024],
                    authors: [],
                    domains: [],
                    credibility: [],
                    types: [],
                    sortBy: 'relevance',
                    sortOrder: 'desc'
                  })}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Content */}
          <div className={`${showFilters && !distractionFreeMode ? 'col-span-9' : 'col-span-12'}`}>
            <Tabs defaultValue="results" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="results" className="gap-2">
                  <FileText size={16} />
                  Results
                </TabsTrigger>
                <TabsTrigger value="citations" className="gap-2">
                  <BookOpen size={16} />
                  Citations
                </TabsTrigger>
                <TabsTrigger value="summary" className="gap-2">
                  <Sparkles size={16} />
                  AI Summary
                </TabsTrigger>
              </TabsList>

              <TabsContent value="results" className="space-y-6">
                {/* Results Header */}
                {!distractionFreeMode && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                        <Input
                          placeholder="Search results..."
                          value={filters.search}
                          onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                          className="pl-10 w-80"
                        />
                      </div>
                      {selectedResults.length > 0 && (
                        <Badge variant="secondary">
                          {selectedResults.length} selected
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setViewMode('grid')}
                        className={viewMode === 'grid' ? 'bg-primary text-primary-foreground' : ''}
                      >
                        <Grid size={16} />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setViewMode('list')}
                        className={viewMode === 'list' ? 'bg-primary text-primary-foreground' : ''}
                      >
                        <List size={16} />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Results Grid/List */}
                <div className={viewMode === 'grid' ? 'grid grid-cols-1 lg:grid-cols-2 gap-6' : 'space-y-4'}>
                  {filteredResults.map((result, index) => (
                    <motion.div
                      key={result.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className={`p-6 hover:shadow-lg transition-shadow ${
                        selectedResults.includes(result.id) ? 'ring-2 ring-primary' : ''
                      }`}>
                        <div className="space-y-4">
                          {/* Result Header */}
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                {!distractionFreeMode && (
                                  <input
                                    type="checkbox"
                                    checked={selectedResults.includes(result.id)}
                                    onChange={() => toggleResultSelection(result.id)}
                                    className="rounded"
                                  />
                                )}
                                <h3 className="font-semibold text-lg leading-tight">{result.title}</h3>
                              </div>
                              
                              <div className="flex flex-wrap items-center gap-2 mb-3">
                                <Badge variant="outline" className={
                                  result.metadata.credibilityScore >= 80 
                                    ? 'border-green-500 text-green-600' 
                                    : result.metadata.credibilityScore >= 60
                                    ? 'border-yellow-500 text-yellow-600'
                                    : 'border-red-500 text-red-600'
                                }>
                                  {result.metadata.credibilityScore}% credible
                                </Badge>
                                <Badge variant="outline">
                                  {result.metadata.wordCount} words
                                </Badge>
                                <Badge variant="outline">
                                  {result.metadata.readingTime} min read
                                </Badge>
                                <Badge variant="outline">
                                  {result.citations.length} citations
                                </Badge>
                                {result.isBookmarked && (
                                  <Badge variant="outline" className="border-blue-500 text-blue-600">
                                    Bookmarked
                                  </Badge>
                                )}
                              </div>

                              <div className="flex flex-wrap gap-1 mb-3">
                                {result.metadata.keyTopics.map(topic => (
                                  <Badge key={topic} variant="secondary" className="text-xs">
                                    {topic}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            {!distractionFreeMode && (
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleBookmark(result.id)}
                                  className={result.isBookmarked ? 'text-blue-600' : ''}
                                >
                                  <BookOpen size={16} />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleAddToComparison(result.id)}
                                >
                                  <Plus size={16} />
                                </Button>
                              </div>
                            )}
                          </div>

                          {/* Result Content */}
                          <div className="prose prose-sm max-w-none dark:prose-invert">
                            <p className="text-muted-foreground leading-relaxed">
                              {result.content.length > 300 
                                ? `${result.content.substring(0, 300)}...` 
                                : result.content
                              }
                            </p>
                          </div>

                          {/* Result Footer */}
                          <div className="flex items-center justify-between pt-4 border-t">
                            <div className="text-xs text-muted-foreground">
                              Updated: {new Date(result.metadata.lastUpdated).toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-2">
                              <Button variant="outline" size="sm">
                                Read Full
                              </Button>
                              {!distractionFreeMode && (
                                <Button variant="outline" size="sm">
                                  <Download size={14} className="mr-1" />
                                  Export
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {filteredResults.length === 0 && (
                  <div className="text-center py-12">
                    <FileText size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
                    <h3 className="text-lg font-semibold mb-2">No Results Found</h3>
                    <p className="text-muted-foreground">
                      Try adjusting your search terms or filters to find relevant research.
                    </p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="citations">
                <CitationManager
                  citations={allCitations}
                  selectedFormat={selectedFormat}
                  onFormatChange={setSelectedFormat}
                  onBookmark={handleCitationBookmark}
                  onExport={() => toast.success('Citations exported')}
                  showOverlapping={false}
                  onToggleOverlapping={() => {}}
                />
              </TabsContent>

              <TabsContent value="summary">
                <AISummaryBox
                  content={filteredResults.map(r => r.content)}
                  citations={allCitations}
                  isGenerating={false}
                  onRegenerateSummary={() => toast.success('Generating new summary')}
                  onExportSummary={() => toast.success('Summary exported')}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
});

ResearchResultsPage.displayName = 'ResearchResultsPage';