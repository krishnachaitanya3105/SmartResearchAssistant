import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { CheckCircle, Upload, FileText, Users, Zap, Moon, Sun, LogOut } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
  isAuthenticated: boolean;
  onLogout: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export function LandingPage({ 
  onGetStarted, 
  onLogin, 
  isAuthenticated, 
  onLogout, 
  darkMode, 
  onToggleDarkMode 
}: LandingPageProps) {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Graduate Student",
      avatar: "SC",
      content: "Cut my research time in half. The AI citations are incredibly accurate and save me hours of manual work."
    },
    {
      name: "Dr. Michael Rodriguez",
      role: "Professor",
      content: "My students are producing higher quality research papers since using this tool. The structured reports are excellent."
    },
    {
      name: "Alex Kim",
      role: "Startup Founder",
      content: "Perfect for market research and competitive analysis. The live data integration keeps our reports current."
    }
  ];

  const useCases = [
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Academic Research",
      description: "Students and researchers can analyze multiple sources, generate structured reports with proper citations."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Team Collaboration",
      description: "Startup teams can conduct market research, analyze competitors, and share insights seamlessly."
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Quick Analysis",
      description: "Professionals can get instant insights from documents, reports, and live data sources."
    }
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "$9",
      credits: "10 credits",
      features: [
        "10 research reports per month",
        "Basic file upload (PDF, DOCX)",
        "Standard citations",
        "Email support"
      ]
    },
    {
      name: "Professional",
      price: "$29",
      credits: "50 credits",
      features: [
        "50 research reports per month",
        "Advanced file upload",
        "Live data integration",
        "Priority support",
        "Export to PDF"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "$99",
      credits: "200 credits",
      features: [
        "200 research reports per month",
        "Unlimited file uploads",
        "Real-time collaboration",
        "Custom integrations",
        "Dedicated support"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-8 w-8 text-primary" />
              <span className="text-xl">ResearchAI</span>
            </div>
            
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleDarkMode}
              >
                {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
              
              {isAuthenticated ? (
                <div className="flex items-center gap-2">
                  <Button onClick={onGetStarted}>Dashboard</Button>
                  <Button variant="ghost" size="icon" onClick={onLogout}>
                    <LogOut className="h-5 w-5" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Button variant="ghost" onClick={onLogin}>
                    Sign In
                  </Button>
                  <Button onClick={onGetStarted}>
                    Get Started
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto text-center">
          <h1 className="mb-6 text-4xl sm:text-5xl lg:text-6xl tracking-tight">
            Your AI-powered Research Assistant
          </h1>
          <p className="mb-8 text-xl text-muted-foreground max-w-3xl mx-auto">
            Transform your research process with AI. Upload documents, ask questions, and get structured reports 
            with citations in minutes, not hours.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" onClick={onGetStarted} className="text-lg px-8 py-6">
              Start Research
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6">
              Upload Files
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6">
              View Pricing
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <h3>Upload Documents</h3>
              <p className="text-muted-foreground">Drop PDFs, DOCX, or text files</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3>Ask Questions</h3>
              <p className="text-muted-foreground">Type your research question</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <h3>Get Reports</h3>
              <p className="text-muted-foreground">Structured insights with citations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Perfect for Every Research Need</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From academic papers to market research, our AI assistant adapts to your workflow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-primary">
                    {useCase.icon}
                  </div>
                  <CardTitle>{useCase.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {useCase.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Trusted by Researchers Worldwide</h2>
            <p className="text-xl text-muted-foreground">
              See what our users are saying about their research experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <p className="mb-4 text-muted-foreground italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p>{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Simple, Credit-Based Pricing</h2>
            <p className="text-xl text-muted-foreground">
              Pay only for what you use. Each research report costs 1 credit.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? 'ring-2 ring-primary' : ''}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl">{plan.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                  <CardDescription className="text-lg">
                    {plan.credits}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                  <Button className="w-full mt-6" variant={plan.popular ? "default" : "outline"}>
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-6 w-6 text-primary" />
              <span>ResearchAI</span>
            </div>
            <p className="text-muted-foreground">
              © 2024 ResearchAI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}