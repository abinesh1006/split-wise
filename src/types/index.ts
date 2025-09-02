export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Group {
  id: string;
  name: string;
  description?: string;
  members: User[];
  createdAt: Date;
  currency: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: Date;
  paidBy: User;
  splitBetween: User[];
  groupId?: string;
  description?: string;
  receipt?: string;
  splitType: 'equal' | 'exact' | 'percentage';
  splits: Split[];
}

export interface Split {
  userId: string;
  amount: number;
  percentage?: number;
  paid: boolean;
}

export interface Balance {
  userId: string;
  amount: number;
  currency: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Settlement {
  id: string;
  fromUser: User;
  toUser: User;
  amount: number;
  currency: string;
  date: Date;
  groupId?: string;
  settled: boolean;
}
