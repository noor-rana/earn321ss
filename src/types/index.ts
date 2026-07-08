export interface UserProfile {
  id: string;
  email: string;
  username: string;
  fullName: string | null;
  role: string;
  isActive: boolean;
  balance: number;
  totalDeposited: number;
  totalWithdrawn: number;
  totalProfit: number;
  todayProfit: number;
  referralCode: string;
  referredBy: string | null;
  referralBonus: number;
  referralEarnings: number;
  twoFactorEnabled: boolean;
  createdAt: Date;
}

export interface InvestmentPlanType {
  id: string;
  name: string;
  minAmount: number;
  maxAmount: number;
  dailyProfit: number;
  duration: number;
  description: string | null;
  isActive: boolean;
}

export interface InvestmentType {
  id: string;
  userId: string;
  planId: string;
  amount: number;
  dailyProfit: number;
  totalProfit: number;
  duration: number;
  remainingDays: number;
  status: string;
  startDate: Date;
  endDate: Date;
  plan: InvestmentPlanType;
}

export interface DepositType {
  id: string;
  userId: string;
  orderId: string;
  amount: number;
  network: string;
  walletAddress: string;
  transactionHash: string | null;
  screenshot: string | null;
  status: string;
  createdAt: Date;
}

export interface WithdrawalType {
  id: string;
  userId: string;
  walletAddress: string;
  network: string;
  amount: number;
  status: string;
  createdAt: Date;
}

export interface TransactionType {
  id: string;
  userId: string;
  type: string;
  amount: number;
  description: string;
  status: string;
  referenceId: string | null;
  createdAt: Date;
}

export interface NotificationType {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: Date;
}
