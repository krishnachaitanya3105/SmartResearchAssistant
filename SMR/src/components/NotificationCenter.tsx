import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { 
  Bell, 
  X, 
  Check, 
  FileText, 
  DollarSign, 
  Shield, 
  Zap,
  Clock,
  AlertCircle,
  CheckCircle,
  Info,
  Users
} from 'lucide-react';
import { useAppStore } from '../lib/store';

interface Notification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  actionText?: string;
  category: 'report' | 'billing' | 'system' | 'account';
}

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationCenter({ isOpen, onClose }: NotificationCenterProps) {
  const { user, reports } = useAppStore();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<string>('all');

  // Generate mock notifications based on user activity
  useEffect(() => {
    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'success',
        title: 'Report Generated Successfully',
        message: 'Your report "AI in Healthcare Market Analysis" is ready for review.',
        timestamp: '2024-01-15T10:30:00Z',
        read: false,
        category: 'report',
        actionUrl: '/report/1',
        actionText: 'View Report'
      },
      {
        id: '2',
        type: 'info',
        title: 'New Features Available',
        message: 'Enhanced citation tracking and live data sources are now available in your reports.',
        timestamp: '2024-01-14T14:20:00Z',
        read: false,
        category: 'system'
      },
      {
        id: '3',
        type: 'warning',
        title: 'Low Credit Balance',
        message: `You have ${user?.credits || 0} credits remaining. Consider purchasing more to continue generating reports.`,
        timestamp: '2024-01-14T09:15:00Z',
        read: user && user.credits > 5,
        category: 'billing',
        actionUrl: '/billing',
        actionText: 'Buy Credits'
      },
      {
        id: '4',
        type: 'success',
        title: 'File Upload Complete',
        message: 'Your document "Research_Paper_2024.pdf" has been processed and is ready for analysis.',
        timestamp: '2024-01-13T16:45:00Z',
        read: true,
        category: 'report'
      },
      {
        id: '5',
        type: 'info',
        title: 'Account Security Update',
        message: 'We\'ve enhanced our security features. Your account is fully protected.',
        timestamp: '2024-01-12T11:00:00Z',
        read: true,
        category: 'account'
      },
      {
        id: '6',
        type: 'error',
        title: 'Report Generation Failed',
        message: 'Unable to process your request due to file format issues. Please try uploading a different file.',
        timestamp: '2024-01-11T08:30:00Z',
        read: true,
        category: 'report'
      }
    ];

    // Filter notifications based on user role
    if (user?.role === 'admin') {
      mockNotifications.push(
        {
          id: '7',
          type: 'info',
          title: 'New User Registration',
          message: '3 new users have joined the platform today.',
          timestamp: '2024-01-15T12:00:00Z',
          read: false,
          category: 'system'
        },
        {
          id: '8',
          type: 'warning',
          title: 'System Maintenance Scheduled',
          message: 'Planned maintenance window: Jan 20, 2024 at 2:00 AM UTC (2 hours).',
          timestamp: '2024-01-14T18:00:00Z',
          read: false,
          category: 'system'
        }
      );
    }

    setNotifications(mockNotifications);
  }, [user, reports]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type: string, category: string) => {
    if (category === 'report') return FileText;
    if (category === 'billing') return DollarSign;
    if (category === 'account') return Shield;
    if (category === 'system') return Users;
    
    switch (type) {
      case 'success': return CheckCircle;
      case 'warning': return AlertCircle;
      case 'error': return AlertCircle;
      default: return Info;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'success': return 'text-green-500';
      case 'warning': return 'text-yellow-500';
      case 'error': return 'text-red-500';
      default: return 'text-blue-500';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, read: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date.toLocaleDateString();
  };

  const filteredNotifications = notifications.filter(n => 
    filter === 'all' || 
    (filter === 'unread' && !n.read) || 
    n.category === filter
  );

  const filters = [
    { key: 'all', label: 'All', count: notifications.length },
    { key: 'unread', label: 'Unread', count: unreadCount },
    { key: 'report', label: 'Reports', count: notifications.filter(n => n.category === 'report').length },
    { key: 'billing', label: 'Billing', count: notifications.filter(n => n.category === 'billing').length },
    { key: 'system', label: 'System', count: notifications.filter(n => n.category === 'system').length }
  ];

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-start justify-end p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: 400, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 400, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <Card className="max-h-[90vh] overflow-hidden">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                <CardTitle>Notifications</CardTitle>
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="h-5 px-2 text-xs">
                    {unreadCount}
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={markAllAsRead}
                    className="text-xs h-8"
                  >
                    <Check className="h-3 w-3 mr-1" />
                    Mark all read
                  </Button>
                )}
                <Button variant="ghost" size="icon" onClick={onClose}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex gap-1 pt-2">
              {filters.map(filterItem => (
                <Button
                  key={filterItem.key}
                  variant={filter === filterItem.key ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setFilter(filterItem.key)}
                  className="text-xs h-8 px-3"
                >
                  {filterItem.label}
                  {filterItem.count > 0 && (
                    <Badge variant="secondary" className="ml-1 h-4 px-1 text-xs">
                      {filterItem.count}
                    </Badge>
                  )}
                </Button>
              ))}
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <ScrollArea className="h-[60vh]">
              <div className="p-4 space-y-3">
                <AnimatePresence>
                  {filteredNotifications.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-8"
                    >
                      <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        {filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
                      </p>
                    </motion.div>
                  ) : (
                    filteredNotifications.map((notification, index) => {
                      const Icon = getIcon(notification.type, notification.category);
                      const iconColor = getIconColor(notification.type);

                      return (
                        <motion.div
                          key={notification.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ delay: index * 0.05 }}
                          className={`group relative p-4 rounded-lg border transition-colors hover:bg-muted/50 ${
                            !notification.read ? 'bg-blue-50/50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800' : ''
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <Icon className={`h-5 w-5 mt-0.5 ${iconColor}`} />
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <h4 className={`text-sm font-medium ${!notification.read ? 'font-semibold' : ''}`}>
                                  {notification.title}
                                </h4>
                                <div className="flex items-center gap-2">
                                  {!notification.read && (
                                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                                  )}
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                    onClick={() => deleteNotification(notification.id)}
                                  >
                                    <X className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                              
                              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                {notification.message}
                              </p>
                              
                              <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                  <Clock className="h-3 w-3" />
                                  {formatTimestamp(notification.timestamp)}
                                </div>
                                
                                <div className="flex items-center gap-2">
                                  {notification.actionUrl && (
                                    <Button size="sm" variant="outline" className="h-6 text-xs">
                                      {notification.actionText || 'View'}
                                    </Button>
                                  )}
                                  {!notification.read && (
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => markAsRead(notification.id)}
                                      className="h-6 text-xs"
                                    >
                                      <Check className="h-3 w-3 mr-1" />
                                      Mark read
                                    </Button>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })
                  )}
                </AnimatePresence>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}

// Notification trigger component
export function NotificationTrigger() {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3); // This would come from your notification state

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="relative"
        onClick={() => setIsOpen(true)}
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full flex items-center justify-center"
          >
            <span className="text-xs text-white font-medium">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          </motion.div>
        )}
      </Button>
      
      <AnimatePresence>
        {isOpen && (
          <NotificationCenter 
            isOpen={isOpen} 
            onClose={() => setIsOpen(false)} 
          />
        )}
      </AnimatePresence>
    </>
  );
}