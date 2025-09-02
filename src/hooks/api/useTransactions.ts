import { useState, useEffect } from 'react';
import { transactionAPI, type Transaction, type RecordPaymentRequest } from '../../api';
import { useAuthState } from './useAuthState';

// Hook for transaction management
export const useTransactions = () => {
  const [userTransactions, setUserTransactions] = useState<Transaction[]>([]);
  const [sentTransactions, setSentTransactions] = useState<Transaction[]>([]);
  const [receivedTransactions, setReceivedTransactions] = useState<Transaction[]>([]);
  const [pendingTransactions, setPendingTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { isAuthenticated, isLoading: authLoading } = useAuthState();

  // Load transactions only when user is authenticated
  useEffect(() => {
    if (isAuthenticated && !authLoading) {
      const currentUserId = localStorage.getItem('current_user_id');
      if (currentUserId) {
        loadUserTransactions(Number(currentUserId));
      }
    } else if (!isAuthenticated && !authLoading) {
      // Clear data when not authenticated
      setUserTransactions([]);
      setSentTransactions([]);
      setReceivedTransactions([]);
      setPendingTransactions([]);
      setIsLoading(false);
    }
  }, [isAuthenticated, authLoading]);

  const loadUserTransactions = async (userId: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const [userTxns, sentTxns, receivedTxns, pendingTxns] = await Promise.all([
        transactionAPI.getUserTransactions(userId),
        transactionAPI.getSentTransactions(userId),
        transactionAPI.getReceivedTransactions(userId),
        transactionAPI.getPendingTransactions(userId),
      ]);

      if (userTxns.success) setUserTransactions(userTxns.data);
      if (sentTxns.success) setSentTransactions(sentTxns.data);
      if (receivedTxns.success) setReceivedTransactions(receivedTxns.data);
      if (pendingTxns.success) setPendingTransactions(pendingTxns.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const recordPayment = async (paymentData: RecordPaymentRequest): Promise<Transaction> => {
    setError(null);
    try {
      const response = await transactionAPI.recordPayment(paymentData);
      if (response.success) {
        // Refresh transactions
        const currentUserId = localStorage.getItem('current_user_id');
        if (currentUserId) {
          await loadUserTransactions(Number(currentUserId));
        }
        return response.data;
      }
      throw new Error('Failed to record payment');
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const completeTransaction = async (transactionId: number): Promise<void> => {
    setError(null);
    try {
      const response = await transactionAPI.completeTransaction(transactionId);
      if (response.success) {
        // Refresh transactions
        const currentUserId = localStorage.getItem('current_user_id');
        if (currentUserId) {
          await loadUserTransactions(Number(currentUserId));
        }
      }
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const cancelTransaction = async (transactionId: number): Promise<void> => {
    setError(null);
    try {
      const response = await transactionAPI.cancelTransaction(transactionId);
      if (response.success) {
        // Refresh transactions
        const currentUserId = localStorage.getItem('current_user_id');
        if (currentUserId) {
          await loadUserTransactions(Number(currentUserId));
        }
      }
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const refreshTransactions = async () => {
    const currentUserId = localStorage.getItem('current_user_id');
    if (currentUserId) {
      await loadUserTransactions(Number(currentUserId));
    }
  };

  return {
    userTransactions,
    sentTransactions,
    receivedTransactions,
    pendingTransactions,
    isLoading,
    error,
    recordPayment,
    completeTransaction,
    cancelTransaction,
    refreshTransactions,
  };
};
