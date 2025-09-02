import { useEffect } from 'react';

// Placeholder analytics function (you can integrate with your backend analytics)
const trackEvent = (eventName: string, properties?: any) => {
  console.log('📊 Analytics Event:', eventName, properties);
  // TODO: Send to your backend analytics service
};

// Hook for tracking page views
export const usePageView = (pageName: string) => {
  useEffect(() => {
    trackEvent('page_view', {
      page_title: pageName,
      page_location: window.location.href
    });
  }, [pageName]);
};

// Hook for tracking user actions
export const useAnalytics = () => {
  const trackUserAction = (action: string, details?: { [key: string]: any }) => {
    trackEvent('user_action', {
      action,
      ...details,
      timestamp: new Date().toISOString()
    });
  };

  const trackExpenseAction = (action: 'create' | 'update' | 'delete' | 'settle', expenseData?: {
    amount?: number;
    category?: string;
    participants?: number;
    hasGroup?: boolean;
  }) => {
    trackEvent('expense_action', {
      action,
      ...expenseData
    });
  };

  const trackGroupAction = (action: 'create' | 'update' | 'delete' | 'join' | 'leave', groupData?: {
    memberCount?: number;
    isActive?: boolean;
  }) => {
    trackEvent('group_action', {
      action,
      ...groupData
    });
  };

  const trackSettlementAction = (action: 'create' | 'complete', settlementData?: {
    amount?: number;
    hasGroup?: boolean;
  }) => {
    trackEvent('settlement_action', {
      action,
      ...settlementData
    });
  };

  return {
    trackUserAction,
    trackExpenseAction,
    trackGroupAction,
    trackSettlementAction
  };
};
