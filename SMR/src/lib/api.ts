// Mock API functions with realistic delays and error handling

export interface GenerateReportRequest {
  question: string;
  files: File[];
}

export interface GenerateReportResponse {
  reportId: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  estimatedTime?: number;
}

export interface UploadFileResponse {
  fileId: string;
  filename: string;
  size: number;
  uploadUrl?: string;
}

export interface BillingInfo {
  customerId: string;
  subscription?: {
    id: string;
    status: 'active' | 'canceled' | 'past_due';
    currentPeriodEnd: string;
    plan: string;
  };
  paymentMethods: Array<{
    id: string;
    type: 'card';
    last4: string;
    brand: string;
    isDefault: boolean;
  }>;
}

export interface CreditPurchaseRequest {
  amount: number; // in cents
  credits: number;
}

// Simulate network delay
const delay = (ms: number = 1000 + Math.random() * 2000) => 
  new Promise(resolve => setTimeout(resolve, ms));

// Simulate random errors
const shouldFail = (rate: number = 0.1) => Math.random() < rate;

export const api = {
  // Authentication
  async login(email: string, password: string) {
    await delay(1500);
    if (shouldFail(0.05)) {
      throw new Error('Invalid credentials');
    }
    
    return {
      user: {
        id: 'user_' + Math.random().toString(36).substr(2, 9),
        email,
        name: email.split('@')[0],
        role: email.includes('admin') ? 'admin' : 'user',
        credits: Math.floor(Math.random() * 50) + 10
      },
      token: 'mock_jwt_token_' + Math.random().toString(36)
    };
  },

  async signup(email: string, password: string, name: string) {
    await delay(2000);
    if (shouldFail(0.03)) {
      throw new Error('Email already exists');
    }
    
    return {
      user: {
        id: 'user_' + Math.random().toString(36).substr(2, 9),
        email,
        name,
        role: 'user' as const,
        credits: 5 // Welcome credits
      },
      token: 'mock_jwt_token_' + Math.random().toString(36)
    };
  },

  async googleAuth() {
    await delay(1000);
    return {
      user: {
        id: 'user_' + Math.random().toString(36).substr(2, 9),
        email: 'user@gmail.com',
        name: 'Google User',
        avatar: 'https://lh3.googleusercontent.com/a/default-user=s96-c',
        role: 'user' as const,
        credits: 10
      },
      token: 'mock_jwt_token_' + Math.random().toString(36)
    };
  },

  // File Upload
  async uploadFile(file: File): Promise<UploadFileResponse> {
    await delay(2000 + (file.size / 1000000) * 1000); // Longer for larger files
    
    if (shouldFail(0.05)) {
      throw new Error('File upload failed. Please try again.');
    }

    // Simulate file type validation
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (!allowedTypes.includes(file.type)) {
      throw new Error('File type not supported. Please upload PDF, DOCX, or TXT files.');
    }

    // Simulate size limit (10MB)
    if (file.size > 10 * 1024 * 1024) {
      throw new Error('File size too large. Maximum size is 10MB.');
    }

    return {
      fileId: 'file_' + Math.random().toString(36).substr(2, 9),
      filename: file.name,
      size: file.size
    };
  },

  // Report Generation
  async generateReport(request: GenerateReportRequest): Promise<GenerateReportResponse> {
    await delay(1500);
    
    if (shouldFail(0.03)) {
      throw new Error('Failed to start report generation. Please try again.');
    }

    const reportId = 'report_' + Math.random().toString(36).substr(2, 9);
    
    // Simulate background processing
    setTimeout(async () => {
      // This would normally be handled by webhooks/polling
      console.log(`Report ${reportId} completed`);
    }, 10000 + Math.random() * 20000);

    return {
      reportId,
      status: 'processing',
      estimatedTime: 15 + Math.random() * 30 // 15-45 seconds
    };
  },

  // Report fetching
  async getReport(reportId: string) {
    await delay(800);
    
    if (shouldFail(0.02)) {
      throw new Error('Failed to fetch report');
    }

    // Mock report content
    const mockContent = `# Research Report: ${reportId}

## Executive Summary
This comprehensive research report provides detailed analysis based on your inquiry and uploaded documents. Our AI system has processed the information and generated insights with proper citations.

## Key Findings
1. **Primary Insight**: Based on the analysis of your documents, there are several key patterns that emerge.
2. **Secondary Observations**: The data suggests multiple correlation points that warrant further investigation.
3. **Recommendations**: Strategic recommendations based on the research findings.

## Detailed Analysis
The uploaded documents reveal important trends and patterns. Through natural language processing and machine learning analysis, we've identified:

- Significant data points that support the main hypothesis
- Counter-arguments that should be considered
- Areas requiring additional research

## Citations
[1] Document 1 - Page 3, Paragraph 2
[2] Document 2 - Section 4.1
[3] Document 1 - Conclusion, Page 15

## Conclusion
This analysis provides a solid foundation for decision-making based on the available evidence.`;

    return {
      id: reportId,
      title: `Research Report - ${new Date().toLocaleDateString()}`,
      question: 'Sample research question',
      status: Math.random() > 0.1 ? 'completed' : 'processing',
      createdAt: new Date().toISOString(),
      content: mockContent,
      files: ['document1.pdf', 'document2.docx'],
      citations: [
        'Document 1 - Page 3, Paragraph 2',
        'Document 2 - Section 4.1', 
        'Document 1 - Conclusion, Page 15'
      ]
    };
  },

  // Billing
  async getBillingInfo(): Promise<BillingInfo> {
    await delay(1200);
    
    if (shouldFail(0.02)) {
      throw new Error('Failed to fetch billing information');
    }

    return {
      customerId: 'cus_' + Math.random().toString(36).substr(2, 9),
      subscription: Math.random() > 0.3 ? {
        id: 'sub_' + Math.random().toString(36).substr(2, 9),
        status: 'active',
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        plan: 'Professional'
      } : undefined,
      paymentMethods: [
        {
          id: 'pm_' + Math.random().toString(36).substr(2, 9),
          type: 'card',
          last4: '4242',
          brand: 'visa',
          isDefault: true
        }
      ]
    };
  },

  async purchaseCredits(request: CreditPurchaseRequest) {
    await delay(3000);
    
    if (shouldFail(0.05)) {
      throw new Error('Payment failed. Please try again or use a different payment method.');
    }

    return {
      transactionId: 'txn_' + Math.random().toString(36).substr(2, 9),
      credits: request.credits,
      amount: request.amount,
      status: 'completed'
    };
  },

  // Admin APIs
  async getUsers() {
    await delay(1000);
    
    if (shouldFail(0.02)) {
      throw new Error('Failed to fetch users');
    }

    return Array.from({ length: 25 }, (_, i) => ({
      id: `user_${i + 1}`,
      email: `user${i + 1}@example.com`,
      name: `User ${i + 1}`,
      role: i === 0 ? 'admin' : 'user',
      credits: Math.floor(Math.random() * 100),
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      lastLogin: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
    }));
  },

  async getAllReports() {
    await delay(1500);
    
    if (shouldFail(0.02)) {
      throw new Error('Failed to fetch reports');
    }

    return Array.from({ length: 50 }, (_, i) => ({
      id: `report_${i + 1}`,
      title: `Research Report ${i + 1}`,
      question: `Sample research question ${i + 1}`,
      status: ['completed', 'processing', 'failed'][Math.floor(Math.random() * 3)],
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      userId: `user_${Math.floor(Math.random() * 25) + 1}`,
      files: [`document${i + 1}.pdf`],
      citations: [`Citation ${i + 1}`]
    }));
  },

  async getAnalytics() {
    await delay(800);
    
    return {
      totalUsers: 1234,
      totalReports: 5678,
      reportsToday: 45,
      creditsUsedToday: 234,
      revenue: {
        total: 12450.50,
        thisMonth: 2340.25,
        lastMonth: 2890.75
      },
      usage: {
        daily: Array.from({ length: 30 }, (_, i) => ({
          date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          reports: Math.floor(Math.random() * 50) + 10,
          users: Math.floor(Math.random() * 20) + 5
        }))
      }
    };
  }
};