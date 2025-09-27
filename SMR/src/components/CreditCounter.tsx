import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Zap, Plus, TrendingUp, Clock } from 'lucide-react';

interface CreditCounterProps {
  credits: {
    total: number;
    used: number;
    remaining: number;
  };
}

export function CreditCounter({ credits }: CreditCounterProps) {
  const usagePercentage = (credits.used / credits.total) * 100;
  
  const getUsageColor = () => {
    if (usagePercentage >= 90) return 'text-red-500';
    if (usagePercentage >= 70) return 'text-yellow-500';
    return 'text-green-500';
  };

  const getProgressColor = () => {
    if (usagePercentage >= 90) return 'bg-red-500';
    if (usagePercentage >= 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Current Credits */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-base">Current Credits</CardTitle>
          <Zap className="h-5 w-5 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-baseline gap-2">
              <span className={`text-3xl ${getUsageColor()}`}>
                {credits.remaining}
              </span>
              <span className="text-muted-foreground">remaining</span>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Usage this month</span>
                <span>{credits.used}/{credits.total}</span>
              </div>
              <Progress 
                value={usagePercentage} 
                className="h-2"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <Badge variant="secondary" className="text-xs">
                Professional Plan
              </Badge>
              <span className="text-sm text-muted-foreground">
                {usagePercentage.toFixed(0)}% used
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Usage Stats */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-base">Usage Statistics</CardTitle>
          <TrendingUp className="h-5 w-5 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">This month</span>
              <span className="text-2xl">{credits.used}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Average per day</span>
              <span className="text-lg">0.1</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Most active day</span>
              <span className="text-sm">Yesterday (2 reports)</span>
            </div>
            
            <div className="pt-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Resets on Feb 1, 2024</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Purchase More Credits */}
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Need More Credits?
          </CardTitle>
          <CardDescription>
            Upgrade your plan or purchase additional credits to continue generating reports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-muted/30">
              <CardContent className="p-4 text-center">
                <div className="space-y-2">
                  <h4 className="text-lg">+25 Credits</h4>
                  <p className="text-2xl">$15</p>
                  <p className="text-sm text-muted-foreground">One-time purchase</p>
                  <Button variant="outline" className="w-full">
                    Buy Now
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-muted/30">
              <CardContent className="p-4 text-center">
                <div className="space-y-2">
                  <h4 className="text-lg">+50 Credits</h4>
                  <p className="text-2xl">$25</p>
                  <p className="text-sm text-muted-foreground">One-time purchase</p>
                  <Button variant="outline" className="w-full">
                    Buy Now
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-primary/5 border-primary">
              <CardContent className="p-4 text-center">
                <div className="space-y-2">
                  <Badge className="mb-2">Popular</Badge>
                  <h4 className="text-lg">Upgrade Plan</h4>
                  <p className="text-2xl">$99</p>
                  <p className="text-sm text-muted-foreground">200 credits/month</p>
                  <Button className="w-full">
                    Upgrade
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="mt-6 p-4 bg-muted/30 rounded-lg">
            <div className="flex items-start gap-3">
              <Zap className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <h4 className="text-sm mb-1">Credit Usage Tips</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Each research report costs 1 credit</li>
                  <li>• Upload multiple files to get more comprehensive reports</li>
                  <li>• Live data integration doesn't cost extra credits</li>
                  <li>• Credits roll over each month (up to 50 credits)</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}