import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  BookOpen, 
  FileText, 
  Star, 
  Trash2, 
  Download, 
  Search,
  Calendar,
  Tag,
  Filter,
  Archive,
  FolderOpen,
  Plus
} from 'lucide-react';
import { Citation } from './CitationManager';
import { toast } from 'sonner@2.0.3';

interface SavedReport {
  id: string;
  title: string;
  content: string;
  savedDate: string;
  tags: string[];
  folder: string;
  readingProgress: number;
  notes: string;
  metadata: {
    wordCount: number;
    readingTime: number;
    credibilityScore: number;
  };
}

interface SavedCitation {
  id: string;
  citation: Citation;
  savedDate: string;
  tags: string[];
  folder: string;
  notes: string;
  priority: 'high' | 'medium' | 'low';
}

interface ReadingList {
  id: string;
  name: string;
  description: string;
  items: string[];
  createdDate: string;
  lastUpdated: string;
  color: string;
}

interface SavedItemsPageProps {
  onBack: () => void;
}

export function SavedItemsPage({ onBack }: SavedItemsPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFolder, setSelectedFolder] = useState('all');
  const [selectedTag, setSelectedTag] = useState('all');
  const [sortBy, setSortBy] = useState<'date' | 'title' | 'progress'>('date');
  const [showCreateList, setShowCreateList] = useState(false);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  // Mock data
  const [savedReports] = useState<SavedReport[]>([
    {
      id: 'report-1',
      title: 'Comprehensive Analysis of AI in Healthcare Applications',
      content: 'This comprehensive research analysis examines the current state and future prospects...',
      savedDate: '2024-01-15',
      tags: ['AI', 'Healthcare', 'Research'],
      folder: 'AI Research',
      readingProgress: 75,
      notes: 'Important insights on implementation challenges. Need to review section 3.2 again.',
      metadata: {
        wordCount: 1247,
        readingTime: 5,
        credibilityScore: 85
      }
    },
    {
      id: 'report-2',
      title: 'Ethical Frameworks for AI Development and Deployment',
      content: 'This research compilation explores contemporary ethical frameworks...',
      savedDate: '2024-01-20',
      tags: ['Ethics', 'AI', 'Policy'],
      folder: 'Ethics & Policy',
      readingProgress: 45,
      notes: 'Excellent framework comparison. Bookmark page 12 for regulatory section.',
      metadata: {
        wordCount: 952,
        readingTime: 4,
        credibilityScore: 92
      }
    },
    {
      id: 'report-3',
      title: 'Natural Language Processing: Recent Advances',
      content: 'This research synthesis examines recent advances in natural language processing...',
      savedDate: '2024-01-25',
      tags: ['NLP', 'Machine Learning', 'Technology'],
      folder: 'Technical Research',
      readingProgress: 100,
      notes: 'Completed reading. Great technical depth on transformer architectures.',
      metadata: {
        wordCount: 834,
        readingTime: 3,
        credibilityScore: 78
      }
    }
  ]);

  const [savedCitations] = useState<SavedCitation[]>([
    {
      id: 'citation-1',
      citation: {
        id: '1',
        title: 'Machine Learning Applications in Healthcare: A Systematic Review',
        authors: ['Smith, J.', 'Johnson, M.', 'Williams, K.'],
        year: 2023,
        journal: 'Journal of Medical Informatics',
        doi: '10.1000/123456',
        type: 'journal',
        credibility: 'high',
        domain: 'healthcare.com',
        isBookmarked: true,
        volume: '45',
        issue: '3',
        pages: '123-145'
      },
      savedDate: '2024-01-10',
      tags: ['Healthcare', 'Machine Learning', 'Systematic Review'],
      folder: 'Key Papers',
      notes: 'Foundational paper for healthcare AI research. Cited in multiple projects.',
      priority: 'high'
    },
    {
      id: 'citation-2',
      citation: {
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
      savedDate: '2024-01-18',
      tags: ['Ethics', 'AI Policy', 'Framework'],
      folder: 'Ethics Research',
      notes: 'Current standard for AI ethics frameworks. Good for regulatory discussions.',
      priority: 'medium'
    }
  ]);

  const [readingLists] = useState<ReadingList[]>([
    {
      id: 'list-1',
      name: 'AI in Healthcare - Priority Reading',
      description: 'Essential papers for understanding AI applications in medical settings',
      items: ['report-1', 'citation-1'],
      createdDate: '2024-01-01',
      lastUpdated: '2024-01-15',
      color: 'blue'
    },
    {
      id: 'list-2',
      name: 'Ethics & Regulation Research',
      description: 'Key documents on AI ethics and regulatory frameworks',
      items: ['report-2', 'citation-2'],
      createdDate: '2024-01-05',
      lastUpdated: '2024-01-20',
      color: 'green'
    },
    {
      id: 'list-3',
      name: 'Technical Deep Dives',
      description: 'Advanced technical papers on AI/ML methodologies',
      items: ['report-3'],
      createdDate: '2024-01-10',
      lastUpdated: '2024-01-25',
      color: 'purple'
    }
  ]);

  const folders = [...new Set([...savedReports.map(r => r.folder), ...savedCitations.map(c => c.folder)])];
  const tags = [...new Set([...savedReports.flatMap(r => r.tags), ...savedCitations.flatMap(c => c.tags)])];

  const filteredReports = savedReports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFolder = selectedFolder === 'all' || report.folder === selectedFolder;
    const matchesTag = selectedTag === 'all' || report.tags.includes(selectedTag);
    return matchesSearch && matchesFolder && matchesTag;
  });

  const filteredCitations = savedCitations.filter(citation => {
    const matchesSearch = citation.citation.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         citation.citation.authors.some(author => author.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         citation.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFolder = selectedFolder === 'all' || citation.folder === selectedFolder;
    const matchesTag = selectedTag === 'all' || citation.tags.includes(selectedTag);
    return matchesSearch && matchesFolder && matchesTag;
  });

  const handleDeleteItem = (itemId: string, type: 'report' | 'citation') => {
    toast.success(`${type} removed from saved items`);
  };

  const handleArchiveItem = (itemId: string, type: 'report' | 'citation') => {
    toast.success(`${type} archived`);
  };

  const handleExportSelected = () => {
    if (selectedItems.length === 0) {
      toast.error('No items selected');
      return;
    }
    toast.success(`Exporting ${selectedItems.length} selected items`);
  };

  const getPriorityColor = (priority: 'high' | 'medium' | 'low') => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200';
      case 'low': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200';
    }
  };

  const getListColor = (color: string) => {
    const colors = {
      blue: 'border-blue-500 bg-blue-50 dark:bg-blue-950',
      green: 'border-green-500 bg-green-50 dark:bg-green-950',
      purple: 'border-purple-500 bg-purple-50 dark:bg-purple-950',
      red: 'border-red-500 bg-red-50 dark:bg-red-950',
      yellow: 'border-yellow-500 bg-yellow-50 dark:bg-yellow-950',
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack}>
                <BookOpen size={20} className="mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-xl font-semibold">Saved Items</h1>
                <p className="text-sm text-muted-foreground">
                  {savedReports.length} reports, {savedCitations.length} citations, {readingLists.length} reading lists
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {selectedItems.length > 0 && (
                <>
                  <Badge variant="secondary">{selectedItems.length} selected</Badge>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleExportSelected}
                    className="gap-2"
                  >
                    <Download size={16} />
                    Export Selected
                  </Button>
                </>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCreateList(true)}
                className="gap-2"
              >
                <Plus size={16} />
                New List
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Filters */}
        <Card className="p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search saved items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={selectedFolder} onValueChange={setSelectedFolder}>
              <SelectTrigger>
                <FolderOpen size={16} className="mr-2" />
                <SelectValue placeholder="All Folders" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Folders</SelectItem>
                {folders.map(folder => (
                  <SelectItem key={folder} value={folder}>{folder}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedTag} onValueChange={setSelectedTag}>
              <SelectTrigger>
                <Tag size={16} className="mr-2" />
                <SelectValue placeholder="All Tags" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tags</SelectItem>
                {tags.map(tag => (
                  <SelectItem key={tag} value={tag}>{tag}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={(value) => setSortBy(value as any)}>
              <SelectTrigger>
                <Filter size={16} className="mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Date Saved</SelectItem>
                <SelectItem value="title">Title</SelectItem>
                <SelectItem value="progress">Reading Progress</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Content Tabs */}
        <Tabs defaultValue="reports" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="reports" className="gap-2">
              <FileText size={16} />
              Reports ({savedReports.length})
            </TabsTrigger>
            <TabsTrigger value="citations" className="gap-2">
              <BookOpen size={16} />
              Citations ({savedCitations.length})
            </TabsTrigger>
            <TabsTrigger value="lists" className="gap-2">
              <Star size={16} />
              Reading Lists ({readingLists.length})
            </TabsTrigger>
            <TabsTrigger value="archived" className="gap-2">
              <Archive size={16} />
              Archived
            </TabsTrigger>
          </TabsList>

          <TabsContent value="reports" className="space-y-4">
            {filteredReports.map((report, index) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(report.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedItems(prev => [...prev, report.id]);
                              } else {
                                setSelectedItems(prev => prev.filter(id => id !== report.id));
                              }
                            }}
                            className="rounded"
                          />
                          <h3 className="font-semibold text-lg">{report.title}</h3>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <Badge variant="outline">
                            <FolderOpen size={12} className="mr-1" />
                            {report.folder}
                          </Badge>
                          <Badge variant="outline" className={
                            report.metadata.credibilityScore >= 80 
                              ? 'border-green-500 text-green-600' 
                              : report.metadata.credibilityScore >= 60
                              ? 'border-yellow-500 text-yellow-600'
                              : 'border-red-500 text-red-600'
                          }>
                            {report.metadata.credibilityScore}% credible
                          </Badge>
                          <Badge variant="outline">
                            {report.metadata.wordCount} words
                          </Badge>
                          <Badge variant="outline">
                            {report.readingProgress}% read
                          </Badge>
                        </div>

                        <div className="flex flex-wrap gap-1 mb-3">
                          {report.tags.map(tag => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        {/* Reading Progress Bar */}
                        <div className="mb-3">
                          <div className="flex justify-between text-xs text-muted-foreground mb-1">
                            <span>Reading Progress</span>
                            <span>{report.readingProgress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all"
                              style={{ width: `${report.readingProgress}%` }}
                            ></div>
                          </div>
                        </div>

                        {report.notes && (
                          <div className="bg-muted p-3 rounded-lg">
                            <p className="text-sm text-muted-foreground italic">"{report.notes}"</p>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <FileText size={16} />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleArchiveItem(report.id, 'report')}
                        >
                          <Archive size={16} />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDeleteItem(report.id, 'report')}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="text-xs text-muted-foreground flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          Saved: {new Date(report.savedDate).toLocaleDateString()}
                        </span>
                        <span>{report.metadata.readingTime} min read</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          Continue Reading
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download size={14} className="mr-1" />
                          Export
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}

            {filteredReports.length === 0 && (
              <div className="text-center py-12">
                <FileText size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No Saved Reports</h3>
                <p className="text-muted-foreground">
                  Save reports from your research results to access them here.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="citations" className="space-y-4">
            {filteredCitations.map((savedCitation, index) => (
              <motion.div
                key={savedCitation.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(savedCitation.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedItems(prev => [...prev, savedCitation.id]);
                              } else {
                                setSelectedItems(prev => prev.filter(id => id !== savedCitation.id));
                              }
                            }}
                            className="rounded"
                          />
                          <h3 className="font-semibold text-lg">{savedCitation.citation.title}</h3>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <Badge variant="outline">
                            <FolderOpen size={12} className="mr-1" />
                            {savedCitation.folder}
                          </Badge>
                          <Badge variant="outline" className={getPriorityColor(savedCitation.priority)}>
                            {savedCitation.priority} priority
                          </Badge>
                          <Badge variant="outline">
                            {savedCitation.citation.type}
                          </Badge>
                          <Badge variant="outline">
                            {savedCitation.citation.year}
                          </Badge>
                        </div>

                        <div className="text-sm text-muted-foreground mb-2">
                          {savedCitation.citation.authors.join(', ')} ({savedCitation.citation.year})
                          {savedCitation.citation.journal && ` • ${savedCitation.citation.journal}`}
                        </div>

                        <div className="flex flex-wrap gap-1 mb-3">
                          {savedCitation.tags.map(tag => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        {savedCitation.notes && (
                          <div className="bg-muted p-3 rounded-lg">
                            <p className="text-sm text-muted-foreground italic">"{savedCitation.notes}"</p>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <BookOpen size={16} />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleArchiveItem(savedCitation.id, 'citation')}
                        >
                          <Archive size={16} />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDeleteItem(savedCitation.id, 'citation')}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          Saved: {new Date(savedCitation.savedDate).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          View Citation
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download size={14} className="mr-1" />
                          Export
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}

            {filteredCitations.length === 0 && (
              <div className="text-center py-12">
                <BookOpen size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No Saved Citations</h3>
                <p className="text-muted-foreground">
                  Bookmark citations from your research to access them here.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="lists" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {readingLists.map((list, index) => (
                <motion.div
                  key={list.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`p-6 border-l-4 ${getListColor(list.color)} hover:shadow-lg transition-shadow`}>
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2">{list.name}</h3>
                          <p className="text-sm text-muted-foreground mb-3">{list.description}</p>
                          
                          <div className="flex items-center gap-2 mb-3">
                            <Badge variant="outline">
                              {list.items.length} items
                            </Badge>
                            <Badge variant="outline" className={`border-${list.color}-500 text-${list.color}-600`}>
                              {list.color}
                            </Badge>
                          </div>
                        </div>
                        
                        <Button variant="ghost" size="sm">
                          <Star size={16} />
                        </Button>
                      </div>

                      <div className="text-xs text-muted-foreground">
                        <div>Created: {new Date(list.createdDate).toLocaleDateString()}</div>
                        <div>Updated: {new Date(list.lastUpdated).toLocaleDateString()}</div>
                      </div>

                      <div className="flex items-center gap-2 pt-4 border-t">
                        <Button variant="outline" size="sm" className="flex-1">
                          Open List
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Plus size={16} />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {readingLists.length === 0 && (
              <div className="text-center py-12">
                <Star size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No Reading Lists</h3>
                <p className="text-muted-foreground">
                  Create reading lists to organize your saved research items.
                </p>
                <Button 
                  className="mt-4"
                  onClick={() => setShowCreateList(true)}
                >
                  <Plus size={16} className="mr-2" />
                  Create Your First List
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="archived">
            <div className="text-center py-12">
              <Archive size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-semibold mb-2">No Archived Items</h3>
              <p className="text-muted-foreground">
                Archived items will appear here for later reference.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}