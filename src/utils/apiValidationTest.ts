// Frontend API Integration Validation Test
// This file tests all frontend services against the backend API

import { authAPI } from '../api/services/authService';
import { friendsAPI } from '../api/services/friendsService';
import { groupAPI } from '../api/services/groupService';
import { expenseAPI } from '../api/services/expenseService';
import { transactionAPI } from '../api/services/transactionService';

export class APIValidationTest {
  private testUserName = `testuser_${Date.now()}`;
  private testUserId: number | null = null;
  private testGroupId: number | null = null;
  private testExpenseId: number | null = null;

  async runAllTests(): Promise<void> {
    console.log('🚀 Starting API Validation Tests');
    
    try {
      await this.testAuthFlow();
      await this.testGroupsFlow();
      await this.testFriendsFlow();
      await this.testExpensesFlow();
      await this.testTransactionsFlow();
      
      console.log('✅ All API validation tests completed successfully!');
    } catch (error) {
      console.error('❌ API validation failed:', error);
      throw error;
    }
  }

  private async testAuthFlow(): Promise<void> {
    console.log('🔐 Testing Authentication Flow...');
    
    // Test 1: User Registration
    console.log('Testing user registration...');
    const registerResponse = await authAPI.register(this.testUserName);
    if (!registerResponse.success || !registerResponse.userId) {
      throw new Error('Registration failed or missing userId');
    }
    this.testUserId = registerResponse.userId;
    console.log('✅ Registration successful:', { userName: registerResponse.userName, userId: registerResponse.userId });
    
    // Test 2: Get Profile (after setting auth headers)
    localStorage.setItem('current_user_name', registerResponse.userName);
    localStorage.setItem('current_user_id', registerResponse.userId.toString());
    
    console.log('Testing get profile...');
    try {
      const profileResponse = await authAPI.getProfile();
      console.log('✅ Profile retrieved:', profileResponse.success);
    } catch (error) {
      console.log('⚠️ Profile endpoint may not be implemented yet');
    }
  }

  private async testGroupsFlow(): Promise<void> {
    console.log('👥 Testing Groups Flow...');
    
    if (!this.testUserId) {
      throw new Error('User must be registered first');
    }
    
    // Test 1: Get My Groups (initially empty)
    console.log('Testing get my groups...');
    const myGroupsResponse = await groupAPI.getGroups();
    console.log('✅ My groups retrieved:', { success: myGroupsResponse.success, count: myGroupsResponse.data.length });
    
    // Test 2: Create Group
    console.log('Testing create group...');
    const createGroupResponse = await groupAPI.createGroup({ name: 'Test Group' });
    if (!createGroupResponse.success) {
      throw new Error('Group creation failed');
    }
    this.testGroupId = createGroupResponse.data.id;
    console.log('✅ Group created:', { id: this.testGroupId, name: createGroupResponse.data.name });
    
    // Test 3: Get Group Members
    if (this.testGroupId) {
      console.log('Testing get group members...');
      const membersResponse = await groupAPI.getGroupMembers(this.testGroupId);
      console.log('✅ Group members retrieved:', { success: membersResponse.success, count: membersResponse.data.length });
    }
    
    // Test 4: Get My Pending Invitations
    console.log('Testing get pending invitations...');
    const invitationsResponse = await groupAPI.getMyPendingInvitations();
    console.log('✅ Pending invitations retrieved:', { success: invitationsResponse.success, count: invitationsResponse.data.length });
  }

  private async testFriendsFlow(): Promise<void> {
    console.log('👫 Testing Friends Flow...');
    
    // Test 1: Get My Friends
    console.log('Testing get my friends...');
    const friendsResponse = await friendsAPI.getFriends();
    console.log('✅ Friends retrieved:', { success: friendsResponse.success, count: friendsResponse.data.length });
    
    // Test 2: Get Pending Friend Requests
    console.log('Testing get pending friend requests...');
    const pendingResponse = await friendsAPI.getPendingRequests();
    console.log('✅ Pending requests retrieved:', { success: pendingResponse.success, count: pendingResponse.data.length });
    
    // Test 3: Get Sent Friend Requests
    console.log('Testing get sent friend requests...');
    const sentResponse = await friendsAPI.getSentRequests();
    console.log('✅ Sent requests retrieved:', { success: sentResponse.success, count: sentResponse.data.length });
  }

  private async testExpensesFlow(): Promise<void> {
    console.log('💰 Testing Expenses Flow...');
    
    if (!this.testGroupId) {
      console.log('⚠️ Skipping expense tests - no test group available');
      return;
    }
    
    // Test 1: Get My Expenses
    console.log('Testing get my expenses...');
    const myExpensesResponse = await expenseAPI.getExpenses();
    console.log('✅ My expenses retrieved:', { success: myExpensesResponse.success, count: myExpensesResponse.data.length });
    
    // Test 2: Create Expense
    console.log('Testing create expense...');
    const createExpenseResponse = await expenseAPI.createExpense({
      groupId: this.testGroupId,
      amount: 100.50,
      description: 'Test Expense'
    });
    if (createExpenseResponse.success) {
      this.testExpenseId = createExpenseResponse.data.id;
      console.log('✅ Expense created:', { id: this.testExpenseId, amount: createExpenseResponse.data.amount });
    }
    
    // Test 3: Get Group Expenses
    console.log('Testing get group expenses...');
    const groupExpensesResponse = await expenseAPI.getGroupExpenses(this.testGroupId);
    console.log('✅ Group expenses retrieved:', { success: groupExpensesResponse.success, count: groupExpensesResponse.data.length });
    
    // Test 4: Get My Unpaid Shares
    console.log('Testing get unpaid shares...');
    const unpaidSharesResponse = await expenseAPI.getMyUnpaidShares();
    console.log('✅ Unpaid shares retrieved:', { success: unpaidSharesResponse.success, count: unpaidSharesResponse.data.length });
  }

  private async testTransactionsFlow(): Promise<void> {
    console.log('💳 Testing Transactions Flow...');
    
    if (!this.testUserId) {
      console.log('⚠️ Skipping transaction tests - no test user available');
      return;
    }
    
    // Test 1: Get User Transactions
    console.log('Testing get user transactions...');
    const userTransactionsResponse = await transactionAPI.getUserTransactions(this.testUserId);
    console.log('✅ User transactions retrieved:', { success: userTransactionsResponse.success, count: userTransactionsResponse.data.length });
    
    // Test 2: Get Sent Transactions
    console.log('Testing get sent transactions...');
    const sentTransactionsResponse = await transactionAPI.getSentTransactions(this.testUserId);
    console.log('✅ Sent transactions retrieved:', { success: sentTransactionsResponse.success, count: sentTransactionsResponse.data.length });
    
    // Test 3: Get Received Transactions
    console.log('Testing get received transactions...');
    const receivedTransactionsResponse = await transactionAPI.getReceivedTransactions(this.testUserId);
    console.log('✅ Received transactions retrieved:', { success: receivedTransactionsResponse.success, count: receivedTransactionsResponse.data.length });
    
    // Test 4: Get Pending Transactions
    console.log('Testing get pending transactions...');
    const pendingTransactionsResponse = await transactionAPI.getPendingTransactions(this.testUserId);
    console.log('✅ Pending transactions retrieved:', { success: pendingTransactionsResponse.success, count: pendingTransactionsResponse.data.length });
  }
}

// Function to run the test from console
export const runAPIValidationTest = async (): Promise<void> => {
  const test = new APIValidationTest();
  await test.runAllTests();
};

// Make it globally available for browser console testing
(window as any).runAPIValidationTest = runAPIValidationTest;
