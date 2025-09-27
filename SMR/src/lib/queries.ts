import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api';
import { useAppStore } from './store';
import { toast } from 'sonner';

// Query Keys
export const queryKeys = {
  reports: ['reports'],
  report: (id: string) => ['report', id],
  billing: ['billing'],
  users: ['users'],
  analytics: ['analytics'],
  allReports: ['allReports']
};

// Auth Mutations
export const useLoginMutation = () => {
  const { setUser, setAuthenticated, setCurrentPage } = useAppStore();
  
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      api.login(email, password),
    onSuccess: (data) => {
      setUser(data.user);
      setAuthenticated(true);
      setCurrentPage('dashboard');
      toast.success('Successfully logged in!');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Login failed');
    }
  });
};

export const useSignupMutation = () => {
  const { setUser, setAuthenticated, setCurrentPage } = useAppStore();
  
  return useMutation({
    mutationFn: ({ email, password, name }: { email: string; password: string; name: string }) =>
      api.signup(email, password, name),
    onSuccess: (data) => {
      setUser(data.user);
      setAuthenticated(true);
      setCurrentPage('dashboard');
      toast.success('Account created successfully!');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Signup failed');
    }
  });
};

export const useGoogleAuthMutation = () => {
  const { setUser, setAuthenticated, setCurrentPage } = useAppStore();
  
  return useMutation({
    mutationFn: api.googleAuth,
    onSuccess: (data) => {
      setUser(data.user);
      setAuthenticated(true);
      setCurrentPage('dashboard');
      toast.success('Successfully logged in with Google!');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Google authentication failed');
    }
  });
};

// File Upload Mutation
export const useFileUploadMutation = () => {
  const { setIsUploadingFiles } = useAppStore();
  
  return useMutation({
    mutationFn: api.uploadFile,
    onMutate: () => {
      setIsUploadingFiles(true);
    },
    onSettled: () => {
      setIsUploadingFiles(false);
    },
    onError: (error: Error) => {
      toast.error(error.message || 'File upload failed');
    }
  });
};

// Report Generation
export const useGenerateReportMutation = () => {
  const queryClient = useQueryClient();
  const { setIsGeneratingReport, addReport, updateCredits, user } = useAppStore();
  
  return useMutation({
    mutationFn: api.generateReport,
    onMutate: () => {
      setIsGeneratingReport(true);
    },
    onSuccess: (data, variables) => {
      // Add the new report to the store
      addReport({
        id: data.reportId,
        title: `Research Report - ${new Date().toLocaleDateString()}`,
        question: variables.question,
        status: data.status,
        createdAt: new Date().toISOString(),
        files: variables.files.map(f => f.name),
        citations: []
      });
      
      // Deduct credits
      if (user) {
        updateCredits(Math.max(0, user.credits - 1));
      }
      
      // Invalidate reports query
      queryClient.invalidateQueries({ queryKey: queryKeys.reports });
      
      toast.success('Report generation started!');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to generate report');
    },
    onSettled: () => {
      setIsGeneratingReport(false);
    }
  });
};

// Report Queries
export const useReportQuery = (reportId: string | null) => {
  return useQuery({
    queryKey: queryKeys.report(reportId || ''),
    queryFn: () => api.getReport(reportId!),
    enabled: !!reportId,
    staleTime: 30000, // 30 seconds
    retry: 3
  });
};

// Billing Queries
export const useBillingQuery = () => {
  const { isAuthenticated } = useAppStore();
  
  return useQuery({
    queryKey: queryKeys.billing,
    queryFn: api.getBillingInfo,
    enabled: isAuthenticated,
    staleTime: 60000 // 1 minute
  });
};

export const usePurchaseCreditsMutation = () => {
  const queryClient = useQueryClient();
  const { updateCredits, user, addTransaction } = useAppStore();
  
  return useMutation({
    mutationFn: api.purchaseCredits,
    onSuccess: (data, variables) => {
      // Update credits
      if (user) {
        updateCredits(user.credits + variables.credits);
      }
      
      // Add transaction record
      addTransaction({
        id: data.transactionId,
        type: 'purchase',
        amount: variables.amount,
        credits: variables.credits,
        description: `Purchased ${variables.credits} credits`,
        date: new Date().toISOString(),
        status: 'completed'
      });
      
      // Invalidate billing query
      queryClient.invalidateQueries({ queryKey: queryKeys.billing });
      
      toast.success(`Successfully purchased ${variables.credits} credits!`);
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Purchase failed');
    }
  });
};

// Admin Queries
export const useUsersQuery = () => {
  const { user } = useAppStore();
  
  return useQuery({
    queryKey: queryKeys.users,
    queryFn: api.getUsers,
    enabled: user?.role === 'admin',
    staleTime: 60000 // 1 minute
  });
};

export const useAllReportsQuery = () => {
  const { user } = useAppStore();
  
  return useQuery({
    queryKey: queryKeys.allReports,
    queryFn: api.getAllReports,
    enabled: user?.role === 'admin',
    staleTime: 30000 // 30 seconds
  });
};

export const useAnalyticsQuery = () => {
  const { user } = useAppStore();
  
  return useQuery({
    queryKey: queryKeys.analytics,
    queryFn: api.getAnalytics,
    enabled: user?.role === 'admin',
    staleTime: 300000, // 5 minutes
    refetchInterval: 300000 // Auto-refresh every 5 minutes
  });
};