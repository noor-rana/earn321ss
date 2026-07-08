import { v4 as uuidv4 } from 'uuid';

export function generateOrderId(): string {
  const prefix = 'EPK';
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = uuidv4().slice(0, 8).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
}

export function generateReferralCode(): string {
  return uuidv4().slice(0, 8).toUpperCase();
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

export function calculateROI(amount: number, dailyProfit: number, duration: number): number {
  return ((dailyProfit * duration) / amount) * 100;
}

export function calculateTotalReturn(amount: number, dailyProfit: number, duration: number): number {
  return amount + dailyProfit * duration;
}

export function cn(...classes: unknown[]): string {
  return classes.filter((c): c is string => typeof c === 'string').join(' ');
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}
