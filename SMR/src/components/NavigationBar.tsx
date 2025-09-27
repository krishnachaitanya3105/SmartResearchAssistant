import React from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Home, 
  Upload, 
  FileSearch, 
  BookOpen, 
  Settings,
  Bell,
  User,
  Sun,
  Moon,
  CreditCard
} from 'lucide-react';

interface NavigationBarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  user: any;
  onLogout: () => void;
  notificationCount?: number;
  creditCount?: number;
}

export function NavigationBar({
  currentPage,
  onNavigate,
  darkMode,
  onToggleDarkMode,
  user,
  onLogout,
  notificationCount = 0,
  creditCount = 0
}: NavigationBarProps) {
  const navigationItems = [
    {
      id: 'dashboard',
      label: 'Home',
      icon: Home,
      description: 'Dashboard and overview'
    },
    {
      id: 'upload',
      label: 'Upload',
      icon: Upload,
      description: 'Upload research files'
    },
    {
      id: 'results',
      label: 'Results',
      icon: FileSearch,
      description: 'Research results and analysis'
    },
    {
      id: 'saved',
      label: 'Saved',
      icon: BookOpen,
      description: 'Bookmarked items and reading lists'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      description: 'Account and preferences'
    }
  ];

  return (
    <div className="bg-background border-b border-border sticky top-0 z-50 backdrop-blur-lg bg-background/95">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <FileSearch size={20} className="text-white" />
              </div>
              <div className="font-semibold text-lg">
                Smart Research
              </div>
            </div>

            {/* Navigation Items */}
            <nav className="hidden md:flex items-center gap-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                
                return (
                  <div key={item.id} className="relative">
                    <Button
                      variant={isActive ? "secondary" : "ghost"}
                      size="sm"
                      onClick={() => onNavigate(item.id)}
                      className={`gap-2 transition-all duration-200 ${
                        isActive 
                          ? 'bg-primary/10 text-primary border border-primary/20' 
                          : 'hover:bg-muted'
                      }`}
                    >
                      <Icon size={16} />
                      {item.label}
                    </Button>
                    
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute -bottom-4 left-0 right-0 h-0.5 bg-primary rounded-full"
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            {/* Credits Counter */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate('billing')}
              className="gap-2"
            >
              <CreditCard size={16} />
              <span className="hidden sm:inline">{creditCount} Credits</span>
            </Button>

            {/* Notifications */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('notifications')}
              >
                <Bell size={16} />
              </Button>
              {notificationCount > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                >
                  {notificationCount > 9 ? '9+' : notificationCount}
                </Badge>
              )}
            </div>

            {/* Dark Mode Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleDarkMode}
              className="gap-2"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              <span className="hidden sm:inline">
                {darkMode ? 'Light' : 'Dark'}
              </span>
            </Button>

            {/* User Menu */}
            <div className="flex items-center gap-2 pl-3 border-l">
              <div className="hidden sm:block text-right">
                <div className="text-sm font-medium">{user?.name || 'User'}</div>
                <div className="text-xs text-muted-foreground">
                  {user?.email || 'user@example.com'}
                </div>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={onLogout}
                className="gap-2"
              >
                <User size={16} />
                <span className="hidden lg:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-border">
          <div className="flex items-center justify-around py-2">
            {navigationItems.slice(0, 4).map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant="ghost"
                  size="sm"
                  onClick={() => onNavigate(item.id)}
                  className={`flex-col gap-1 h-auto py-2 ${
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-xs">{item.label}</span>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}