import React from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { NotificationTrigger } from './NotificationCenter';
import { 
  Home, 
  FileText, 
  CreditCard, 
  Settings, 
  LogOut, 
  Moon, 
  Sun,
  Zap,
  Shield
} from 'lucide-react';
import { User } from '../lib/store';

interface SidebarProps {
  currentView: 'home' | 'reports' | 'billing' | 'settings' | 'admin';
  onViewChange: (view: 'home' | 'reports' | 'billing' | 'settings' | 'admin') => void;
  onLogout: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  userCredits: {
    total: number;
    used: number;
    remaining: number;
  };
  user: User | null;
}

export function Sidebar({ 
  currentView, 
  onViewChange, 
  onLogout, 
  darkMode, 
  onToggleDarkMode,
  userCredits,
  user 
}: SidebarProps) {
  const baseMenuItems = [
    { id: 'home' as const, label: 'Dashboard', icon: Home },
    { id: 'reports' as const, label: 'My Reports', icon: FileText },
    { id: 'billing' as const, label: 'Credits & Billing', icon: CreditCard },
    { id: 'settings' as const, label: 'Settings', icon: Settings },
  ];

  const adminMenuItems = user?.role === 'admin' ? [
    { id: 'admin' as const, label: 'Admin Dashboard', icon: Shield },
  ] : [];

  const menuItems = [...baseMenuItems, ...adminMenuItems];

  return (
    <motion.div 
      initial={{ x: -264 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
      className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col"
    >
      {/* Logo */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="p-6 border-b border-sidebar-border"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-8 w-8 text-sidebar-primary" />
            <span className="text-xl text-sidebar-foreground">ResearchAI</span>
          </div>
          <NotificationTrigger />
        </div>
        {user && (
          <div className="mt-3 text-sm text-sidebar-foreground/70">
            <div className="font-medium">{user.name}</div>
            <div className="text-xs">{user.email}</div>
            {user.role === 'admin' && (
              <Badge variant="secondary" className="mt-1 text-xs">
                Admin
              </Badge>
            )}
          </div>
        )}
      </motion.div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={`w-full justify-start gap-3 ${
                  isActive 
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground' 
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                }`}
                onClick={() => onViewChange(item.id)}
              >
                <Icon className="h-4 w-4" />
                {item.label}
                {item.id === 'admin' && (
                  <Badge variant="outline" className="ml-auto text-xs">
                    Admin
                  </Badge>
                )}
              </Button>
            </motion.div>
          );
        })}
      </nav>

      {/* Credits Display */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="p-4"
      >
        <Card className="bg-sidebar-accent/50 border-sidebar-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-4 w-4 text-sidebar-primary" />
              <span className="text-sm text-sidebar-foreground">Credits</span>
            </div>
            <div className="flex items-center justify-between">
              <motion.span 
                key={userCredits.remaining}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                className="text-2xl text-sidebar-foreground"
              >
                {userCredits.remaining}
              </motion.span>
              <Badge variant="secondary" className="text-xs">
                Available
              </Badge>
            </div>
            <div className="w-full bg-sidebar-border rounded-full h-2 mt-2">
              <motion.div 
                className="bg-sidebar-primary rounded-full h-2"
                initial={{ width: 0 }}
                animate={{ 
                  width: userCredits.total > 0 
                    ? `${((userCredits.total - userCredits.remaining) / userCredits.total) * 100}%`
                    : '0%'
                }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="text-xs text-sidebar-foreground/70 mt-1">
              {userCredits.total - userCredits.remaining} used of {userCredits.total}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <Separator className="bg-sidebar-border" />

      {/* Bottom Actions */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="p-4 space-y-2"
      >
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          onClick={onToggleDarkMode}
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </Button>
        
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          onClick={onLogout}
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </motion.div>
    </motion.div>
  );
}