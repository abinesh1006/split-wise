import React, { useState } from 'react';
import { BellIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface Notification {
  id: string;
  type: 'expense' | 'payment' | 'reminder' | 'group';
  title: string;
  message: string;
  amount?: number;
  time: string;
  read: boolean;
  actionable?: boolean;
}

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'expense',
      title: 'New expense added',
      message: 'John added "Dinner at Italian Restaurant" to Trip to Europe',
      amount: 85.50,
      time: '2 hours ago',
      read: false,
      actionable: false,
    },
    {
      id: '2',
      type: 'payment',
      title: 'Payment received',
      message: 'Sarah paid you back $45.00 for Coffee & Snacks',
      amount: 45.00,
      time: '5 hours ago',
      read: false,
      actionable: false,
    },
    {
      id: '3',
      type: 'reminder',
      title: 'Payment reminder',
      message: 'You owe Mike $23.75 for Uber ride',
      amount: 23.75,
      time: '1 day ago',
      read: true,
      actionable: true,
    },
    {
      id: '4',
      type: 'group',
      title: 'Added to group',
      message: 'Emma added you to "Weekend Trip" group',
      time: '2 days ago',
      read: true,
      actionable: false,
    },
    {
      id: '5',
      type: 'expense',
      title: 'Expense updated',
      message: 'Alex updated the amount for "Groceries" from $42.00 to $47.50',
      amount: 47.50,
      time: '3 days ago',
      read: true,
      actionable: false,
    },
  ]);

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'expense': return '💳';
      case 'payment': return '✅';
      case 'reminder': return '⏰';
      case 'group': return '👥';
      default: return '🔔';
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'expense': return 'bg-blue-100';
      case 'payment': return 'bg-green-100';
      case 'reminder': return 'bg-yellow-100';
      case 'group': return 'bg-purple-100';
      default: return 'bg-gray-100';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Activity</h1>
            <p className="text-gray-600 text-sm">
              {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-indigo-600 font-medium text-sm"
            >
              Mark all read
            </button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div className="px-6 py-4 space-y-3">
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`expense-item ${!notification.read ? 'ring-2 ring-indigo-100' : ''}`}
              onClick={() => !notification.read && markAsRead(notification.id)}
            >
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 ${getNotificationColor(notification.type)} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className={`font-semibold ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                        {notification.title}
                      </p>
                      <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                        {notification.message}
                      </p>
                      <div className="flex items-center space-x-3 mt-2">
                        <p className="text-gray-500 text-xs">{notification.time}</p>
                        {notification.amount && (
                          <p className="text-indigo-600 font-semibold text-sm">
                            ${notification.amount.toFixed(2)}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {!notification.read && (
                        <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                      )}
                      {notification.actionable && (
                        <div className="flex space-x-1">
                          <button className="w-8 h-8 bg-green-100 hover:bg-green-200 rounded-full flex items-center justify-center">
                            <CheckIcon className="h-4 w-4 text-green-600" />
                          </button>
                          <button className="w-8 h-8 bg-red-100 hover:bg-red-200 rounded-full flex items-center justify-center">
                            <XMarkIcon className="h-4 w-4 text-red-600" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <BellIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications</h3>
            <p className="text-gray-500">You're all caught up! Check back later for updates.</p>
          </div>
        )}
      </div>

      {/* Bottom spacing for navigation */}
      <div className="h-20"></div>
    </div>
  );
};

export default Notifications;
