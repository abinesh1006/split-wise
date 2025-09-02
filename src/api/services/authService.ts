import apiClient from '../apiClientTyped';

// Auth API endpoints
export const authAPI = {
  // Register new user
  register: async (userName: string, name?: string, email?: string, phone?: string): Promise<RegisterResponse> => {
    return apiClient.post<RegisterResponse>('/api/v1/users/register', { 
      userName,
      name,
      email,
      phone
    });
  },

  // Login with email and PIN
  loginWithPin: async (email: string, pin: string): Promise<LoginResponse> => {
    return apiClient.post<LoginResponse>('/api/v1/users/login', { 
      email, 
      pin 
    });
  },

  // Quick start (same as register for now)
  quickStart: async (userName: string): Promise<RegisterResponse> => {
    return apiClient.post<RegisterResponse>('/api/v1/users/register', { 
      userName 
    });
  },

  // Get current user profile
  getProfile: async (): Promise<ProfileResponse> => {
    return apiClient.get<ProfileResponse>('/api/v1/users/my-profile');
  },

  // Set PIN for user
  setupPin: async (pin: string): Promise<ApiResponse> => {
    return apiClient.post<ApiResponse>('/api/v1/users/my-profile/set-pin', { pin });
  },

  // Check if username exists (not available in your API, we'll simulate)
  checkUsernameExists: async (username: string): Promise<boolean> => {
    // This endpoint doesn't exist in your API
    console.log('Checking username:', username);
    return false;
  },
};

// Export types for auth responses
export interface User {
  id: string;
  username: string;
  displayName: string;
  name?: string;
  email?: string;
  phone?: string;
  avatarUrl?: string;
  currency: string;
  currencySymbol: string;
  hasSetupPin: boolean;
  createdAt: string;
  lastSeen: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  userName: string;
  userId: number;  // Registration uses 'userId'
}

export interface LoginResponse {
  success: boolean;
  message: string;
  user: {
    id: number;      // Login uses nested 'user.id'
    name: string;
    userName: string;
    phone?: string;
    email: string;
  };
}

export interface ProfileResponse {
  success: boolean;
  data: User;
}

export interface ApiResponse {
  success: boolean;
  message: string;
}
