import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Skeleton } from './ui/skeleton';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { TrendingUp, TrendingDown, Download, Maximize2 } from 'lucide-react';

export interface ChartData {
  [key: string]: any;
}

export interface ChartWidgetProps {
  title: string;
  description?: string;
  type: 'line' | 'area' | 'bar' | 'pie';
  data: ChartData[];
  dataKey: string;
  xAxisKey?: string;
  height?: number;
  isLoading?: boolean;
  trend?: {
    value: number;
    direction: 'up' | 'down';
    label: string;
  };
  colors?: string[];
  badge?: {
    text: string;
    variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  };
  onExport?: () => void;
  onExpand?: () => void;
  className?: string;
}

const defaultColors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export function ChartWidget({
  title,
  description,
  type,
  data,
  dataKey,
  xAxisKey = 'name',
  height = 300,
  isLoading = false,
  trend,
  colors = defaultColors,
  badge,
  onExport,
  onExpand,
  className = ''
}: ChartWidgetProps) {
  
  const renderChart = () => {
    if (isLoading) {
      return <Skeleton className="w-full h-full" />;
    }

    const commonProps = {
      data,
      width: '100%',
      height: '100%'
    };

    switch (type) {
      case 'line':
        return (
          <ResponsiveContainer {...commonProps}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis 
                dataKey={xAxisKey} 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: 'currentColor', opacity: 0.3 }}
                axisLine={{ stroke: 'currentColor', opacity: 0.3 }}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: 'currentColor', opacity: 0.3 }}
                axisLine={{ stroke: 'currentColor', opacity: 0.3 }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
              />
              <Line
                type="monotone"
                dataKey={dataKey}
                stroke={colors[0]}
                strokeWidth={2}
                dot={{ r: 4, fill: colors[0] }}
                activeDot={{ r: 6, fill: colors[0] }}
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case 'area':
        return (
          <ResponsiveContainer {...commonProps}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis 
                dataKey={xAxisKey} 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: 'currentColor', opacity: 0.3 }}
                axisLine={{ stroke: 'currentColor', opacity: 0.3 }}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: 'currentColor', opacity: 0.3 }}
                axisLine={{ stroke: 'currentColor', opacity: 0.3 }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
              />
              <Area
                type="monotone"
                dataKey={dataKey}
                stroke={colors[0]}
                fill={colors[0]}
                fillOpacity={0.3}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        );

      case 'bar':
        return (
          <ResponsiveContainer {...commonProps}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis 
                dataKey={xAxisKey} 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: 'currentColor', opacity: 0.3 }}
                axisLine={{ stroke: 'currentColor', opacity: 0.3 }}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: 'currentColor', opacity: 0.3 }}
                axisLine={{ stroke: 'currentColor', opacity: 0.3 }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
              />
              <Bar 
                dataKey={dataKey} 
                fill={colors[0]} 
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'pie':
        return (
          <ResponsiveContainer {...commonProps}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={height > 250 ? 60 : 40}
                outerRadius={height > 250 ? 100 : 80}
                paddingAngle={2}
                dataKey={dataKey}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
              />
              <Legend 
                wrapperStyle={{ fontSize: '12px' }}
                iconType="circle"
              />
            </PieChart>
          </ResponsiveContainer>
        );

      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={className}
    >
      <Card className="h-full">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <CardTitle className="text-base">{title}</CardTitle>
                {badge && (
                  <Badge variant={badge.variant || 'secondary'} className="text-xs">
                    {badge.text}
                  </Badge>
                )}
              </div>
              {description && (
                <CardDescription className="text-sm">{description}</CardDescription>
              )}
            </div>
            
            <div className="flex items-center gap-1">
              {onExport && (
                <Button variant="ghost" size="icon" onClick={onExport} className="h-8 w-8">
                  <Download className="h-3 w-3" />
                </Button>
              )}
              {onExpand && (
                <Button variant="ghost" size="icon" onClick={onExpand} className="h-8 w-8">
                  <Maximize2 className="h-3 w-3" />
                </Button>
              )}
            </div>
          </div>
          
          {trend && !isLoading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 pt-2"
            >
              <div className={`flex items-center gap-1 text-sm ${
                trend.direction === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {trend.direction === 'up' ? (
                  <TrendingUp className="h-4 w-4" />
                ) : (
                  <TrendingDown className="h-4 w-4" />
                )}
                <span className="font-medium">
                  {trend.direction === 'up' ? '+' : ''}{trend.value}%
                </span>
              </div>
              <span className="text-sm text-muted-foreground">{trend.label}</span>
            </motion.div>
          )}
        </CardHeader>
        
        <CardContent className="pb-4">
          <div style={{ height: `${height}px` }} className="w-full">
            {renderChart()}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Sample data generators for testing
export const generateSampleData = {
  daily: (days: number = 30) => {
    const data = [];
    const today = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        value: Math.floor(Math.random() * 100) + 20,
        reports: Math.floor(Math.random() * 20) + 5,
        users: Math.floor(Math.random() * 50) + 10
      });
    }
    
    return data;
  },
  
  categories: () => [
    { name: 'Healthcare', value: 35, color: '#3b82f6' },
    { name: 'Technology', value: 25, color: '#10b981' },
    { name: 'Finance', value: 20, color: '#f59e0b' },
    { name: 'Education', value: 12, color: '#ef4444' },
    { name: 'Other', value: 8, color: '#8b5cf6' }
  ],
  
  monthly: () => [
    { month: 'Jan', revenue: 4000, reports: 240 },
    { month: 'Feb', revenue: 3000, reports: 198 },
    { month: 'Mar', revenue: 5000, reports: 350 },
    { month: 'Apr', revenue: 4500, reports: 280 },
    { month: 'May', revenue: 6000, reports: 420 },
    { month: 'Jun', revenue: 5500, reports: 380 }
  ]
};

// Pre-configured chart components for common use cases
export function ReportsChart({ className }: { className?: string }) {
  const data = generateSampleData.daily();
  
  return (
    <ChartWidget
      title="Daily Reports"
      description="Reports generated over the last 30 days"
      type="area"
      data={data}
      dataKey="reports"
      xAxisKey="date"
      height={250}
      trend={{ value: 12.5, direction: 'up', label: 'from last month' }}
      badge={{ text: 'Live', variant: 'secondary' }}
      className={className}
    />
  );
}

export function UsersChart({ className }: { className?: string }) {
  const data = generateSampleData.daily();
  
  return (
    <ChartWidget
      title="Active Users"
      description="Daily active users"
      type="line"
      data={data}
      dataKey="users"
      xAxisKey="date"
      height={250}
      trend={{ value: 8.3, direction: 'up', label: 'from last week' }}
      className={className}
    />
  );
}

export function CategoriesChart({ className }: { className?: string }) {
  const data = generateSampleData.categories();
  
  return (
    <ChartWidget
      title="Research Categories"
      description="Distribution of research topics"
      type="pie"
      data={data}
      dataKey="value"
      height={300}
      colors={data.map(d => d.color)}
      className={className}
    />
  );
}

export function RevenueChart({ className }: { className?: string }) {
  const data = generateSampleData.monthly();
  
  return (
    <ChartWidget
      title="Monthly Revenue"
      description="Revenue growth over time"
      type="bar"
      data={data}
      dataKey="revenue"
      xAxisKey="month"
      height={280}
      trend={{ value: 15.2, direction: 'up', label: 'from last quarter' }}
      badge={{ text: 'Growing', variant: 'default' }}
      className={className}
    />
  );
}