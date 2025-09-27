import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Sparkles, Copy, Download, RefreshCw, Lightbulb, BookOpen, TrendingUp, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface SummaryData {
  overview: string;
  keyFindings: string[];
  methodologies: string[];
  gaps: string[];
  recommendations: string[];
  credibilityAssessment: {
    score: number;
    factors: string[];
  };
  trends: string[];
  controversies: string[];
}

interface AISummaryBoxProps {
  content: string[];
  citations: any[];
  isGenerating: boolean;
  onRegenerateSummary: (type: SummaryType, length: SummaryLength) => void;
  onExportSummary: (summary: SummaryData, type: SummaryType) => void;
  className?: string;
}

type SummaryType = 'overview' | 'analytical' | 'comparative' | 'methodological' | 'critical';
type SummaryLength = 'brief' | 'detailed' | 'comprehensive';

export function AISummaryBox({
  content,
  citations,
  isGenerating,
  onRegenerateSummary,
  onExportSummary,
  className = ''
}: AISummaryBoxProps) {
  const [summaryType, setSummaryType] = useState<SummaryType>('overview');
  const [summaryLength, setSummaryLength] = useState<SummaryLength>('detailed');
  const [summaryData, setSummaryData] = useState<SummaryData>({
    overview: '',
    keyFindings: [],
    methodologies: [],
    gaps: [],
    recommendations: [],
    credibilityAssessment: { score: 0, factors: [] },
    trends: [],
    controversies: []
  });

  // Simulate AI summary generation with debouncing
  useEffect(() => {
    if (content.length > 0) {
      const timeoutId = setTimeout(() => {
        generateMockSummary();
      }, 500); // Debounce to prevent excessive re-generation

      return () => clearTimeout(timeoutId);
    }
  }, [content, summaryType, summaryLength]);

  const generateMockSummary = useCallback(() => {
    // Simulate different summary types with realistic content
    const mockSummaries = {
      overview: {
        brief: "This research compilation examines current developments in the field, highlighting key methodological approaches and emerging trends. The analysis reveals significant consensus on core principles while identifying areas requiring further investigation.",
        detailed: "This comprehensive research summary synthesizes findings from multiple academic sources to provide an integrated view of the current state of knowledge. The analysis encompasses diverse methodological approaches ranging from quantitative statistical analyses to qualitative case studies. Key themes emerge around technological innovation, policy implications, and practical applications. The research demonstrates both convergent findings in fundamental areas and divergent perspectives on implementation strategies. Methodological rigor varies across studies, with higher-quality research consistently supporting core theoretical frameworks.",
        comprehensive: "This extensive research synthesis provides a comprehensive overview of the current academic landscape, integrating findings from peer-reviewed journals, conference proceedings, and authoritative publications. The analysis reveals a complex ecosystem of interconnected research themes, methodological innovations, and theoretical developments. Quantitative meta-analyses demonstrate significant effect sizes in core areas, while qualitative research provides rich contextual understanding of underlying mechanisms. The research timeline spans multiple decades, allowing for identification of evolutionary trends and paradigm shifts. Cross-disciplinary influences are evident, with methodological borrowing and theoretical integration creating hybrid approaches. International perspectives contribute to a global understanding of the phenomena under investigation."
      },
      analytical: {
        brief: "Critical analysis reveals three primary research clusters with varying methodological rigor. Quantitative studies show effect sizes ranging from moderate to large, while qualitative research provides essential contextual frameworks.",
        detailed: "Systematic analysis of the research corpus reveals distinct methodological patterns and quality variations. High-impact studies consistently employ rigorous experimental designs with appropriate controls and statistical power. Meta-analytical approaches demonstrate convergent validity across multiple research contexts. Qualitative investigations utilize established frameworks including grounded theory and phenomenological approaches. Temporal analysis shows increasing methodological sophistication over recent years. Geographic distribution indicates concentrated research activity in specific institutional clusters. Citation patterns reveal influential foundational works and emerging thought leaders.",
        comprehensive: "In-depth analytical examination of the research landscape reveals sophisticated patterns of methodological evolution and theoretical development. Quantitative studies demonstrate increasing statistical sophistication, with growing adoption of advanced techniques including multilevel modeling, structural equation modeling, and machine learning approaches. Effect size calculations indicate practical significance beyond statistical significance, with Cohen's d values typically ranging from 0.5 to 1.2 for primary outcomes. Qualitative research shows parallel sophistication, with rigorous application of established frameworks and innovative methodological hybrids. Cross-cultural validation studies provide evidence of construct validity across diverse populations. Longitudinal studies reveal temporal dynamics and developmental trajectories. Network analysis of citation patterns identifies key knowledge clusters and emerging research frontiers."
      }
    };

    const selectedSummary = mockSummaries[summaryType] || mockSummaries.overview;
    const overview = selectedSummary[summaryLength];

    setSummaryData({
      overview,
      keyFindings: [
        "Significant correlation found between primary variables (r = 0.72, p < 0.001)",
        "Three distinct behavioral patterns identified across diverse populations",
        "Implementation success rates vary by organizational context (42-87%)",
        "Cost-effectiveness demonstrated in 8 out of 10 case studies",
        "Long-term sustainability requires multi-stakeholder engagement"
      ],
      methodologies: [
        "Randomized controlled trials (n=12 studies)",
        "Mixed-methods approaches combining surveys and interviews",
        "Longitudinal cohort studies with 5-year follow-up",
        "Systematic literature reviews and meta-analyses",
        "Ethnographic case studies in naturalistic settings"
      ],
      gaps: [
        "Limited representation from developing country contexts",
        "Insufficient long-term follow-up data (>10 years)",
        "Lack of standardized measurement instruments",
        "Minimal exploration of cost-benefit analyses",
        "Underrepresentation of vulnerable populations"
      ],
      recommendations: [
        "Develop standardized protocols for cross-cultural implementation",
        "Establish longitudinal tracking systems for outcome monitoring",
        "Create open-access datasets for secondary analysis",
        "Design intervention programs with built-in evaluation frameworks",
        "Foster international collaboration networks"
      ],
      credibilityAssessment: {
        score: 78,
        factors: [
          "Peer-reviewed publications from reputable journals",
          "Appropriate sample sizes with power analysis",
          "Clear methodology descriptions and reproducible procedures",
          "Transparent reporting of limitations and potential biases",
          "Independent replication studies confirming key findings"
        ]
      },
      trends: [
        "Increasing use of digital technologies for data collection",
        "Growing emphasis on participatory research approaches",
        "Shift toward interdisciplinary collaboration",
        "Rising focus on implementation science and real-world effectiveness",
        "Integration of artificial intelligence and machine learning methods"
      ],
      controversies: [
        "Debate over optimal measurement approaches and validity",
        "Conflicting findings regarding long-term sustainability",
        "Ethical concerns about data privacy and participant consent",
        "Disagreement on standardization versus contextualization",
        "Resource allocation priorities between research and implementation"
      ]
    });
  }, [summaryType, summaryLength]);

  const summaryTypeOptions = [
    { value: 'overview', label: 'Overview Summary', description: 'General synthesis of key points' },
    { value: 'analytical', label: 'Analytical Summary', description: 'Critical analysis and patterns' },
    { value: 'comparative', label: 'Comparative Summary', description: 'Comparison across studies' },
    { value: 'methodological', label: 'Methodological Summary', description: 'Focus on research methods' },
    { value: 'critical', label: 'Critical Summary', description: 'Gaps and limitations' }
  ];

  const summaryLengthOptions = [
    { value: 'brief', label: 'Brief', description: '1-2 paragraphs' },
    { value: 'detailed', label: 'Detailed', description: '3-4 paragraphs' },
    { value: 'comprehensive', label: 'Comprehensive', description: '5+ paragraphs' }
  ];

  const handleCopySummary = () => {
    const fullSummary = `
# AI Research Summary

## Overview
${summaryData.overview}

## Key Findings
${summaryData.keyFindings.map(finding => `• ${finding}`).join('\n')}

## Methodologies
${summaryData.methodologies.map(method => `• ${method}`).join('\n')}

## Research Gaps
${summaryData.gaps.map(gap => `• ${gap}`).join('\n')}

## Recommendations
${summaryData.recommendations.map(rec => `• ${rec}`).join('\n')}

## Credibility Assessment
Score: ${summaryData.credibilityAssessment.score}/100
${summaryData.credibilityAssessment.factors.map(factor => `• ${factor}`).join('\n')}

## Emerging Trends
${summaryData.trends.map(trend => `• ${trend}`).join('\n')}

## Controversies & Debates
${summaryData.controversies.map(controversy => `• ${controversy}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(fullSummary);
    toast.success('Summary copied to clipboard');
  };

  const getCredibilityColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200';
    return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-200';
  };

  return (
    <Card className={`p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-blue-200 dark:border-blue-800 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
            <Sparkles size={20} className="text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">AI Research Summary</h3>
            <p className="text-sm text-muted-foreground">
              Intelligent analysis of {content.length} documents with {citations.length} citations
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopySummary}
            className="gap-2"
          >
            <Copy size={16} />
            Copy
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onExportSummary(summaryData, summaryType)}
            className="gap-2"
          >
            <Download size={16} />
            Export
          </Button>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Summary Type</label>
          <Select value={summaryType} onValueChange={(value) => setSummaryType(value as SummaryType)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {summaryTypeOptions.map(option => (
                <SelectItem key={option.value} value={option.value}>
                  <div>
                    <div className="font-medium">{option.label}</div>
                    <div className="text-xs text-muted-foreground">{option.description}</div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Length</label>
          <Select value={summaryLength} onValueChange={(value) => setSummaryLength(value as SummaryLength)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {summaryLengthOptions.map(option => (
                <SelectItem key={option.value} value={option.value}>
                  <div>
                    <div className="font-medium">{option.label}</div>
                    <div className="text-xs text-muted-foreground">{option.description}</div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Actions</label>
          <Button
            variant="outline"
            onClick={() => onRegenerateSummary(summaryType, summaryLength)}
            disabled={isGenerating}
            className="w-full gap-2"
          >
            <RefreshCw size={16} className={isGenerating ? 'animate-spin' : ''} />
            {isGenerating ? 'Generating...' : 'Regenerate'}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {isGenerating ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-center py-12"
          >
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-muted-foreground">AI is analyzing your research...</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Overview */}
            <div>
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <BookOpen size={16} />
                Summary Overview
              </h4>
              <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border">
                <p className="leading-relaxed">{summaryData.overview}</p>
              </div>
            </div>

            {/* Key Insights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Key Findings */}
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Lightbulb size={16} />
                  Key Findings
                </h4>
                <div className="space-y-2">
                  {summaryData.keyFindings.map((finding, index) => (
                    <div key={index} className="bg-white dark:bg-gray-900 p-3 rounded-lg border text-sm">
                      {finding}
                    </div>
                  ))}
                </div>
              </div>

              {/* Research Gaps */}
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <AlertCircle size={16} />
                  Research Gaps
                </h4>
                <div className="space-y-2">
                  {summaryData.gaps.map((gap, index) => (
                    <div key={index} className="bg-white dark:bg-gray-900 p-3 rounded-lg border text-sm">
                      {gap}
                    </div>
                  ))}
                </div>
              </div>

              {/* Trends */}
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <TrendingUp size={16} />
                  Emerging Trends
                </h4>
                <div className="space-y-2">
                  {summaryData.trends.map((trend, index) => (
                    <div key={index} className="bg-white dark:bg-gray-900 p-3 rounded-lg border text-sm">
                      {trend}
                    </div>
                  ))}
                </div>
              </div>

              {/* Credibility Assessment */}
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <AlertCircle size={16} />
                  Credibility Assessment
                </h4>
                <div className="bg-white dark:bg-gray-900 p-4 rounded-lg border">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium">Overall Score</span>
                    <Badge className={getCredibilityColor(summaryData.credibilityAssessment.score)}>
                      {summaryData.credibilityAssessment.score}/100
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    {summaryData.credibilityAssessment.factors.slice(0, 3).map((factor, index) => (
                      <div key={index} className="text-xs text-muted-foreground">
                        • {factor}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div>
              <h4 className="font-medium mb-3">Recommendations for Future Research</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {summaryData.recommendations.map((recommendation, index) => (
                  <div key={index} className="bg-white dark:bg-gray-900 p-3 rounded-lg border text-sm">
                    {recommendation}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}