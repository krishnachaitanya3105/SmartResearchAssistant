import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Progress } from './ui/progress';
import { 
  Sparkles, 
  FileText, 
  Zap, 
  Users, 
  ArrowRight, 
  ArrowLeft,
  Check,
  Upload,
  MessageSquare,
  Star,
  Shield,
  Lightbulb
} from 'lucide-react';
import { useAppStore } from '../lib/store';
import { toast } from 'sonner';

interface OnboardingFlowProps {
  onComplete: () => void;
}

const steps = [
  {
    id: 'welcome',
    title: 'Welcome to Smart Research Assistant',
    description: 'Your AI-powered research companion'
  },
  {
    id: 'features',
    title: 'Discover Key Features',
    description: 'See what makes our platform powerful'
  },
  {
    id: 'setup',
    title: 'Quick Setup',
    description: 'Tell us about your research needs'
  },
  {
    id: 'demo',
    title: 'Try It Out',
    description: 'Experience the power firsthand'
  },
  {
    id: 'complete',
    title: 'You\'re All Set!',
    description: 'Ready to start your research journey'
  }
];

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [userInterests, setUserInterests] = useState<string[]>([]);
  const [researchGoals, setResearchGoals] = useState('');
  const [demoQuestion, setDemoQuestion] = useState('');
  const { user, updateCredits } = useAppStore();

  const interests = [
    'Healthcare & Medicine',
    'Technology & AI',
    'Business & Finance',
    'Science & Research',
    'Marketing & Sales',
    'Legal & Compliance',
    'Education & Training',
    'Other'
  ];

  const features = [
    {
      icon: Zap,
      title: 'AI-Powered Analysis',
      description: 'Get instant insights from your documents with advanced AI processing',
      color: 'text-blue-500'
    },
    {
      icon: FileText,
      title: 'Multi-Format Support',
      description: 'Upload PDFs, Word docs, and text files for comprehensive analysis',
      color: 'text-green-500'
    },
    {
      icon: Users,
      title: 'Collaborative Research',
      description: 'Share reports and collaborate with your team seamlessly',
      color: 'text-purple-500'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Enterprise-grade security keeps your research confidential',
      color: 'text-orange-500'
    }
  ];

  const progress = ((currentStep + 1) / steps.length) * 100;

  const toggleInterest = (interest: string) => {
    setUserInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    // Save onboarding data and grant welcome credits
    const welcomeCredits = 3;
    updateCredits((user?.credits || 0) + welcomeCredits);
    
    toast.success(`Welcome! You've received ${welcomeCredits} free credits to get started.`);
    onComplete();
  };

  const renderStep = () => {
    switch (steps[currentStep].id) {
      case 'welcome':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-6"
          >
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full mx-auto flex items-center justify-center mb-6">
                <Sparkles className="h-12 w-12 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                <Star className="h-3 w-3 text-white" />
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold mb-4">Welcome to Smart Research Assistant</h2>
              <p className="text-lg text-muted-foreground mb-6 max-w-md mx-auto">
                Transform your research process with AI-powered insights, automated analysis, and intelligent citations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20">
                <FileText className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                <p className="text-sm font-medium">Upload Documents</p>
              </div>
              <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950/20">
                <MessageSquare className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <p className="text-sm font-medium">Ask Questions</p>
              </div>
              <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-950/20">
                <Lightbulb className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                <p className="text-sm font-medium">Get Insights</p>
              </div>
            </div>
          </motion.div>
        );

      case 'features':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Powerful Features at Your Fingertips</h2>
              <p className="text-muted-foreground">
                Discover what makes our research assistant exceptional
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <feature.icon className={`h-8 w-8 ${feature.color}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-2">{feature.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );

      case 'setup':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Personalize Your Experience</h2>
              <p className="text-muted-foreground">
                Help us tailor the platform to your research needs
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <Label className="text-base font-medium mb-4 block">
                  What areas are you most interested in researching?
                </Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {interests.map((interest) => (
                    <motion.div
                      key={interest}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        variant={userInterests.includes(interest) ? "default" : "outline"}
                        className="w-full justify-start h-auto p-3 text-sm"
                        onClick={() => toggleInterest(interest)}
                      >
                        {userInterests.includes(interest) && (
                          <Check className="h-4 w-4 mr-2" />
                        )}
                        {interest}
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="goals" className="text-base font-medium">
                  What are your main research goals? (Optional)
                </Label>
                <Textarea
                  id="goals"
                  placeholder="e.g., Market analysis for new product launch, Literature review for academic paper, Competitive research..."
                  value={researchGoals}
                  onChange={(e) => setResearchGoals(e.target.value)}
                  className="mt-2"
                  rows={3}
                />
              </div>
            </div>
          </motion.div>
        );

      case 'demo':
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Try a Quick Demo</h2>
              <p className="text-muted-foreground">
                Ask a sample research question to see how our AI works
              </p>
            </div>

            <Card className="bg-gradient-to-br from-blue-50 to-teal-50 dark:from-blue-950/20 dark:to-teal-950/20 border-blue-200 dark:border-blue-800">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <Label htmlFor="demo-question" className="text-base font-medium">
                    Try asking a research question:
                  </Label>
                  <Input
                    id="demo-question"
                    placeholder="e.g., What are the latest trends in artificial intelligence?"
                    value={demoQuestion}
                    onChange={(e) => setDemoQuestion(e.target.value)}
                    className="bg-white dark:bg-gray-900"
                  />
                  
                  {demoQuestion && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="p-4 bg-white dark:bg-gray-900 rounded-lg border"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-sm font-medium">AI Analysis Preview</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Great question! Our AI would analyze this by searching through uploaded documents, 
                        external sources, and provide you with a comprehensive report including key insights, 
                        trends, and properly cited references.
                      </p>
                    </motion.div>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                💡 Upload documents first to get the most accurate and relevant insights
              </p>
            </div>
          </motion.div>
        );

      case 'complete':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6"
          >
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-teal-500 rounded-full mx-auto flex items-center justify-center mb-6">
                <Check className="h-12 w-12 text-white" />
              </div>
              <motion.div
                className="absolute inset-0 w-24 h-24 border-4 border-green-200 rounded-full mx-auto"
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">You're All Set!</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Welcome to Smart Research Assistant. You're ready to start creating amazing research reports.
              </p>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-teal-50 dark:from-blue-950/20 dark:to-teal-950/20 rounded-lg p-6 border">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                <span className="font-semibold">Welcome Bonus</span>
              </div>
              <p className="text-sm text-muted-foreground">
                You've received <strong>3 free credits</strong> to start your research journey!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <Upload className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                <h4 className="font-medium mb-1">1. Upload Files</h4>
                <p className="text-xs text-muted-foreground">
                  Start by uploading your research documents
                </p>
              </div>
              <div className="text-center">
                <MessageSquare className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <h4 className="font-medium mb-1">2. Ask Questions</h4>
                <p className="text-xs text-muted-foreground">
                  Pose your research questions
                </p>
              </div>
              <div className="text-center">
                <FileText className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                <h4 className="font-medium mb-1">3. Get Reports</h4>
                <p className="text-xs text-muted-foreground">
                  Receive comprehensive AI-generated insights
                </p>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-background z-50 overflow-y-auto">
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Step {currentStep + 1} of {steps.length}</span>
                <Badge variant="outline">{steps[currentStep].title}</Badge>
              </div>
              <span className="text-sm text-muted-foreground">
                {Math.round(progress)}% complete
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Step Content */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {renderStep()}
                </motion.div>
              </AnimatePresence>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>

            <div className="flex items-center gap-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index <= currentStep ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={handleNext}
              className="gap-2"
              disabled={currentStep === 2 && userInterests.length === 0}
            >
              {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}