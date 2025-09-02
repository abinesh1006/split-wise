// Central API exports - all APIs defined in one place
export { authAPI } from './services/authService';
export { expenseAPI } from './services/expenseService';
export { groupAPI } from './services/groupService';
export { friendsAPI } from './services/friendsService';
export { transactionAPI } from './services/transactionService';

// Export types
export type { User, RegisterResponse, LoginResponse, ApiResponse } from './services/authService';
export type { 
  Expense, 
  CreateExpenseRequest, 
  ExpenseShare,
  ExpenseStats 
} from './services/expenseService';
export type { 
  Group, 
  CreateGroupRequest, 
  GroupMember, 
  GroupStats,
  GroupInvitation
} from './services/groupService';
export type {
  FriendRequest
} from './services/friendsService';
export type {
  Transaction,
  RecordPaymentRequest
} from './services/transactionService';

// Export API client for custom requests if needed
export { default as apiClient } from './apiClientTyped';

// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  TIMEOUT: 10000,
  MAX_RETRIES: 3,
} as const;
