import React, { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { Filter, X, Search, Calendar, User, Globe, Shield } from 'lucide-react';

export interface FilterOptions {
  search: string;
  yearRange: [number, number];
  authors: string[];
  domains: string[];
  credibility: ('high' | 'medium' | 'low')[];
  types: ('journal' | 'book' | 'website' | 'conference' | 'thesis')[];
  sortBy: 'relevance' | 'year' | 'credibility' | 'title' | 'authors';
  sortOrder: 'asc' | 'desc';
}

interface ResearchFiltersProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  availableAuthors: string[];
  availableDomains: string[];
  isExpanded: boolean;
  onToggleExpanded: () => void;
  activeFilterCount: number;
  onClearAll: () => void;
}

export function ResearchFilters({
  filters,
  onFiltersChange,
  availableAuthors,
  availableDomains,
  isExpanded,
  onToggleExpanded,
  activeFilterCount,
  onClearAll,
}: ResearchFiltersProps) {
  const [tempYearRange, setTempYearRange] = useState(filters.yearRange);

  const updateFilters = useCallback((updates: Partial<FilterOptions>) => {
    onFiltersChange({ ...filters, ...updates });
  }, [filters, onFiltersChange]);

  const currentYear = new Date().getFullYear();
  const minYear = 1900;

  const credibilityOptions = [
    { value: 'high', label: 'High Credibility', icon: Shield, color: 'text-green-600' },
    { value: 'medium', label: 'Medium Credibility', icon: Shield, color: 'text-yellow-600' },
    { value: 'low', label: 'Low Credibility', icon: Shield, color: 'text-red-600' },
  ];

  const typeOptions = [
    { value: 'journal', label: 'Journal Articles' },
    { value: 'book', label: 'Books' },
    { value: 'website', label: 'Websites' },
    { value: 'conference', label: 'Conference Papers' },
    { value: 'thesis', label: 'Theses' },
  ];

  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'year', label: 'Publication Year' },
    { value: 'credibility', label: 'Credibility' },
    { value: 'title', label: 'Title' },
    { value: 'authors', label: 'Authors' },
  ];

  const handleAuthorToggle = (author: string) => {
    const newAuthors = filters.authors.includes(author)
      ? filters.authors.filter(a => a !== author)
      : [...filters.authors, author];
    updateFilters({ authors: newAuthors });
  };

  const handleDomainToggle = (domain: string) => {
    const newDomains = filters.domains.includes(domain)
      ? filters.domains.filter(d => d !== domain)
      : [...filters.domains, domain];
    updateFilters({ domains: newDomains });
  };

  const handleCredibilityToggle = (credibility: 'high' | 'medium' | 'low') => {
    const newCredibility = filters.credibility.includes(credibility)
      ? filters.credibility.filter(c => c !== credibility)
      : [...filters.credibility, credibility];
    updateFilters({ credibility: newCredibility });
  };

  const handleTypeToggle = (type: 'journal' | 'book' | 'website' | 'conference' | 'thesis') => {
    const newTypes = filters.types.includes(type)
      ? filters.types.filter(t => t !== type)
      : [...filters.types, type];
    updateFilters({ types: newTypes });
  };

  return (
    <Card className="p-6 bg-card border">
      {/* Filter Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Filter size={20} className="text-primary" />
          <h3 className="font-semibold">Research Filters</h3>
          {activeFilterCount > 0 && (
            <Badge variant="secondary" className="bg-primary text-primary-foreground">
              {activeFilterCount} active
            </Badge>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearAll}
              className="gap-2 text-muted-foreground hover:text-foreground"
            >
              <X size={16} />
              Clear All
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleExpanded}
            className="gap-2"
          >
            <Filter size={16} />
            {isExpanded ? 'Less Filters' : 'More Filters'}
          </Button>
        </div>
      </div>

      {/* Quick Search */}
      <div className="space-y-4">
        <div className="relative">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search citations by title, author, or keywords..."
            value={filters.search}
            onChange={(e) => updateFilters({ search: e.target.value })}
            className="pl-10"
          />
        </div>

        {/* Basic Filters Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Sort by</Label>
            <Select value={filters.sortBy} onValueChange={(value) => updateFilters({ sortBy: value as FilterOptions['sortBy'] })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Order</Label>
            <Select value={filters.sortOrder} onValueChange={(value) => updateFilters({ sortOrder: value as 'asc' | 'desc' })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="desc">Descending</SelectItem>
                <SelectItem value="asc">Ascending</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Calendar size={16} />
              Year Range
            </Label>
            <div className="px-3 py-2 border rounded-md bg-background">
              <Slider
                value={tempYearRange}
                onValueChange={setTempYearRange}
                onValueCommit={(value) => updateFilters({ yearRange: value as [number, number] })}
                min={minYear}
                max={currentYear}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>{tempYearRange[0]}</span>
                <span>{tempYearRange[1]}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Filters */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6 space-y-6"
          >
            {/* Credibility Filter */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <Shield size={16} />
                Credibility Level
              </Label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {credibilityOptions.map(option => {
                  const Icon = option.icon;
                  return (
                    <div key={option.value} className="flex items-center space-x-2">
                      <Checkbox
                        id={`credibility-${option.value}`}
                        checked={filters.credibility.includes(option.value as any)}
                        onCheckedChange={() => handleCredibilityToggle(option.value as any)}
                      />
                      <Label
                        htmlFor={`credibility-${option.value}`}
                        className={`flex items-center gap-2 cursor-pointer ${option.color}`}
                      >
                        <Icon size={16} />
                        {option.label}
                      </Label>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Publication Type Filter */}
            <div className="space-y-3">
              <Label>Publication Types</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {typeOptions.map(option => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={`type-${option.value}`}
                      checked={filters.types.includes(option.value as any)}
                      onCheckedChange={() => handleTypeToggle(option.value as any)}
                    />
                    <Label htmlFor={`type-${option.value}`} className="cursor-pointer">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Authors Filter */}
            {availableAuthors.length > 0 && (
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <User size={16} />
                  Authors ({filters.authors.length} selected)
                </Label>
                <div className="max-h-32 overflow-y-auto border rounded-md p-3 space-y-2">
                  {availableAuthors.slice(0, 20).map(author => (
                    <div key={author} className="flex items-center space-x-2">
                      <Checkbox
                        id={`author-${author}`}
                        checked={filters.authors.includes(author)}
                        onCheckedChange={() => handleAuthorToggle(author)}
                      />
                      <Label htmlFor={`author-${author}`} className="cursor-pointer text-sm">
                        {author}
                      </Label>
                    </div>
                  ))}
                  {availableAuthors.length > 20 && (
                    <p className="text-xs text-muted-foreground mt-2">
                      ...and {availableAuthors.length - 20} more
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Domains Filter */}
            {availableDomains.length > 0 && (
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <Globe size={16} />
                  Domains ({filters.domains.length} selected)
                </Label>
                <div className="flex flex-wrap gap-2">
                  {availableDomains.map(domain => (
                    <Badge
                      key={domain}
                      variant={filters.domains.includes(domain) ? "default" : "outline"}
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                      onClick={() => handleDomainToggle(domain)}
                    >
                      {domain}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}