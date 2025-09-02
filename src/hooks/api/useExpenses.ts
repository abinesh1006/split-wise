import { useState, useEffect } from 'react';
import { expenseAPI, type Expense, type CreateExpenseRequest, type ExpenseStats } from '../../api';
import { useAuthState } from './useAuthState';

// Hook for expense management
export const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [stats, setStats] = useState<ExpenseStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { isAuthenticated, isLoading: authLoading } = useAuthState();

  // Load expenses only when user is authenticated
  useEffect(() => {
    if (isAuthenticated && !authLoading) {
      loadExpenses();
      loadStats();
    } else if (!isAuthenticated && !authLoading) {
      // Clear data when not authenticated
      setExpenses([]);
      setStats(null);
      setIsLoading(false);
    }
  }, [isAuthenticated, authLoading]);

  const loadExpenses = async (filters?: Parameters<typeof expenseAPI.getExpenses>[0]) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await expenseAPI.getExpenses(filters);
      setExpenses(data.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const loadStats = async (timeframe?: 'week' | 'month' | 'year') => {
    try {
      const data = await expenseAPI.getExpenseStats(timeframe);
      setStats(data.data);
    } catch (err: any) {
      console.error('Error loading stats:', err);
    }
  };

  const createExpense = async (expenseData: CreateExpenseRequest): Promise<Expense> => {
    setError(null);
    try {
      const newExpense = await expenseAPI.createExpense(expenseData);
      setExpenses(prev => [newExpense.data, ...prev]);
      // Refresh stats
      loadStats();
      return newExpense.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const updateExpense = async (expenseId: string, updateData: Partial<CreateExpenseRequest>): Promise<void> => {
    setError(null);
    try {
      const updatedExpense = await expenseAPI.updateExpense(expenseId, updateData);
      setExpenses(prev => prev.map(exp => exp.id === expenseId ? updatedExpense.data : exp));
      // Refresh stats
      loadStats();
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const deleteExpense = async (expenseId: string): Promise<void> => {
    setError(null);
    try {
      await expenseAPI.deleteExpense(expenseId);
      setExpenses(prev => prev.filter(exp => exp.id !== expenseId));
      // Refresh stats
      loadStats();
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const settleExpense = async (expenseId: string, settlementData: {
    settledBy: string;
    settlementMethod: string;
    notes?: string;
  }): Promise<void> => {
    setError(null);
    try {
      await expenseAPI.settleExpense(expenseId, settlementData);
      setExpenses(prev => prev.map(exp => 
        exp.id === expenseId ? { ...exp, isSettled: true } : exp
      ));
      // Refresh stats
      loadStats();
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const markParticipantPaid = async (expenseId: string, participantId: string): Promise<void> => {
    setError(null);
    try {
      await expenseAPI.markParticipantPaid(expenseId, participantId);
      setExpenses(prev => prev.map(exp => {
        if (exp.id === expenseId) {
          return {
            ...exp,
            participants: exp.participants.map(p => 
              p.userId === participantId ? { ...p, isPaid: true } : p
            )
          };
        }
        return exp;
      }));
      // Refresh stats
      loadStats();
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const refreshExpenses = async (filters?: Parameters<typeof expenseAPI.getExpenses>[0]) => {
    await loadExpenses(filters);
  };

  return {
    expenses,
    stats,
    isLoading,
    error,
    createExpense,
    updateExpense,
    deleteExpense,
    settleExpense,
    markParticipantPaid,
    refreshExpenses,
    loadStats,
  };
};
