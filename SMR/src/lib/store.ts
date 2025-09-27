import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin';
  credits: number;
}

export interface Report {
  id: string;
  title: string;
  question: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: string;
  content?: string;
  files: string[];
  citations: string[];
}

export interface Transaction {
  id: string;
  type: 'purchase' | 'usage' | 'refund';
  amount: number;
  credits: number;
  description: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  
  // UI State
  darkMode: boolean;
  currentPage: 'landing' | 'dashboard' | 'report' | 'billing' | 'admin' | 'results' | 'saved' | 'upload' | 'settings';
  selectedReportId: string | null;
  showOnboarding: boolean;
  notifications: Notification[];
  unreadNotificationCount: number;
  
  // Data
  reports: Report[];
  transactions: Transaction[];
  notifications: Notification[];
  unreadNotificationCount: number;
  
  // Loading states
  isGeneratingReport: boolean;
  isUploadingFiles: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  setAuthenticated: (isAuth: boolean) => void;
  setDarkMode: (dark: boolean) => void;
  setCurrentPage: (page: AppState['currentPage']) => void;
  setSelectedReportId: (id: string | null) => void;
  setShowOnboarding: (show: boolean) => void;
  addReport: (report: Report) => void;
  updateReport: (id: string, updates: Partial<Report>) => void;
  addTransaction: (transaction: Transaction) => void;
  setIsGeneratingReport: (loading: boolean) => void;
  setIsUploadingFiles: (loading: boolean) => void;
  updateCredits: (credits: number) => void;
  addNotification: (notification: Notification) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  logout: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      darkMode: false,
      currentPage: 'landing',
      selectedReportId: null,
      showOnboarding: false,
      reports: [],
      transactions: [],
      notifications: [],
      unreadNotificationCount: 0,
      isGeneratingReport: false,
      isUploadingFiles: false,

      // Actions
      setUser: (user) => set({ user }),
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      setDarkMode: (darkMode) => {
        set({ darkMode });
        if (typeof window !== 'undefined') {
          document.documentElement.classList.toggle('dark', darkMode);
        }
      },
      setCurrentPage: (currentPage) => set({ currentPage }),
      setSelectedReportId: (selectedReportId) => set({ selectedReportId }),
      setShowOnboarding: (showOnboarding) => set({ showOnboarding }),
      
      addReport: (report) => set((state) => ({ 
        reports: [report, ...state.reports] 
      })),
      
      updateReport: (id, updates) => set((state) => ({
        reports: state.reports.map(report => 
          report.id === id ? { ...report, ...updates } : report
        )
      })),
      
      addTransaction: (transaction) => set((state) => ({
        transactions: [transaction, ...state.transactions]
      })),
      
      setIsGeneratingReport: (isGeneratingReport) => set({ isGeneratingReport }),
      setIsUploadingFiles: (isUploadingFiles) => set({ isUploadingFiles }),
      
      updateCredits: (credits) => set((state) => ({
        user: state.user ? { ...state.user, credits } : null
      })),
      
      addNotification: (notification) => set((state) => ({
        notifications: [notification, ...state.notifications],
        unreadNotificationCount: state.unreadNotificationCount + 1
      })),
      
      markNotificationRead: (id) => set((state) => ({
        notifications: state.notifications.map(n => 
          n.id === id ? { ...n, read: true } : n
        ),
        unreadNotificationCount: Math.max(0, state.unreadNotificationCount - 1)
      })),
      
      markAllNotificationsRead: () => set((state) => ({
        notifications: state.notifications.map(n => ({ ...n, read: true })),
        unreadNotificationCount: 0
      })),
      
      logout: () => set({
        user: null,
        isAuthenticated: false,
        currentPage: 'landing',
        selectedReportId: null,
        showOnboarding: false,
        reports: [],
        transactions: [],
        notifications: [],
        unreadNotificationCount: 0
      })
    }),
    {
      name: 'app-storage',
      partialize: (state) => ({
        darkMode: state.darkMode,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        showOnboarding: state.showOnboarding,
        reports: state.reports,
        transactions: state.transactions,
        notifications: state.notifications,
        unreadNotificationCount: state.unreadNotificationCount
      })
    }
  )
);