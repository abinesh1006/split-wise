import apiClient from '../apiClientTyped';

// Transaction API endpoints  
export const transactionAPI = {
  // Record payment between users
  recordPayment: async (paymentData: RecordPaymentRequest): Promise<TransactionResponse> => {
    return apiClient.post<TransactionResponse>('/api/v1/transactions', paymentData);
  },

  // Complete transaction
  completeTransaction: async (transactionId: number): Promise<ApiResponse> => {
    return apiClient.post<ApiResponse>(`/api/v1/transactions/${transactionId}/complete`);
  },

  // Cancel transaction
  cancelTransaction: async (transactionId: number): Promise<ApiResponse> => {
    return apiClient.post<ApiResponse>(`/api/v1/transactions/${transactionId}/cancel`);
  },

  // Get user transactions
  getUserTransactions: async (userId: number): Promise<TransactionsResponse> => {
    return apiClient.get<TransactionsResponse>(`/api/v1/transactions/user/${userId}`);
  },

  // Get sent transactions
  getSentTransactions: async (userId: number): Promise<TransactionsResponse> => {
    return apiClient.get<TransactionsResponse>(`/api/v1/transactions/user/${userId}/sent`);
  },

  // Get received transactions
  getReceivedTransactions: async (userId: number): Promise<TransactionsResponse> => {
    return apiClient.get<TransactionsResponse>(`/api/v1/transactions/user/${userId}/received`);
  },

  // Get pending transactions
  getPendingTransactions: async (userId: number): Promise<TransactionsResponse> => {
    return apiClient.get<TransactionsResponse>(`/api/v1/transactions/user/${userId}/pending`);
  },
};

// Types
export interface RecordPaymentRequest {
  fromUserId: number;
  toUserId: number;
  amount: number;
}

export interface Transaction {
  id: number;
  fromUserId: number;
  toUserId: number;
  amount: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: string;
  completedAt?: string;
  cancelledAt?: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
}

export interface TransactionResponse {
  success: boolean;
  data: Transaction;
}

export interface TransactionsResponse {
  success: boolean;
  data: Transaction[];
}
