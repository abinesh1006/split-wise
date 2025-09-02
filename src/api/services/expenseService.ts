import apiClient from '../apiClientTyped';

// Expense API endpoints
export const expenseAPI = {
  // Create new expense
  createExpense: async (expenseData: CreateExpenseRequest): Promise<ExpenseResponse> => {
    return apiClient.post<ExpenseResponse>('/api/v1/expenses', expenseData);
  },

  // Get my expenses
  getExpenses: async (): Promise<ExpensesResponse> => {
    return apiClient.get<ExpensesResponse>('/api/v1/expenses/my-expenses');
  },

  // Get group expenses
  getGroupExpenses: async (groupId: number): Promise<ExpensesResponse> => {
    return apiClient.get<ExpensesResponse>(`/api/v1/expenses/group/${groupId}`);
  },

  // Get my unpaid shares
  getMyUnpaidShares: async (): Promise<SharesResponse> => {
    return apiClient.get<SharesResponse>('/api/v1/expenses/my-unpaid-shares');
  },

  // Get expense shares
  getExpenseShares: async (expenseId: number): Promise<SharesResponse> => {
    return apiClient.get<SharesResponse>(`/api/v1/expenses/${expenseId}/shares`);
  },

  // Split expense equally
  splitExpenseEqually: async (expenseId: number): Promise<ApiResponse> => {
    return apiClient.post<ApiResponse>(`/api/v1/expenses/${expenseId}/split-equally`);
  },

  // Split expense with custom amounts
  splitExpenseCustom: async (expenseId: number, userShares: Record<string, number>): Promise<ApiResponse> => {
    return apiClient.post<ApiResponse>(`/api/v1/expenses/${expenseId}/split-custom`, { userShares });
  },

  // Mark share as paid
  markShareAsPaid: async (shareId: number): Promise<ApiResponse> => {
    return apiClient.post<ApiResponse>(`/api/v1/expenses/shares/${shareId}/mark-paid`);
  },

  // Note: The following methods are not available in your API spec
  // You might need to implement these on your backend

  updateExpense: async (expenseId: string, updateData: any): Promise<ExpenseResponse> => {
    console.log('Update expense not available in API:', expenseId);
    throw new Error('Update expense endpoint not available');
  },

  deleteExpense: async (expenseId: string): Promise<void> => {
    console.log('Delete expense not available in API:', expenseId);
    throw new Error('Delete expense endpoint not available');
  },

  getExpenseStats: async (timeframe?: string): Promise<any> => {
    console.log('Expense stats not available in API:', timeframe);
    throw new Error('Expense stats endpoint not available');
  },
};

// Types
export interface CreateExpenseRequest {
  groupId: number;
  amount: number;
  description: string;
}

export interface SplitExpenseCustomRequest {
  userShares: Record<string, number>;
}

export interface Expense {
  id: number;
  groupId: number;
  amount: number;
  description: string;
  createdBy: number;
  createdByName: string;
  createdAt: string;
  updatedAt: string;
  shares: ExpenseShare[];
}

export interface ExpenseShare {
  id: number;
  expenseId: number;
  userId: number;
  username: string;
  amount: number;
  isPaid: boolean;
  paidAt?: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
}

export interface ExpenseResponse {
  success: boolean;
  data: Expense;
}

export interface ExpensesResponse {
  success: boolean;
  data: Expense[];
}

export interface SharesResponse {
  success: boolean;
  data: ExpenseShare[];
}

export interface ExpenseStats {
  totalExpenses: number;
  totalAmount: number;
  monthlyTrend: Array<{
    month: string;
    amount: number;
    count: number;
  }>;
  categoryBreakdown: Record<string, number>;
}
