import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  try {
    await requireAdmin();

    const stats = await prisma.siteStats.findUnique({ where: { id: 'default' } });
    const totalUsers = await prisma.user.count();
    const pendingDeposits = await prisma.deposit.count({ where: { status: 'pending' } });
    const pendingWithdrawals = await prisma.withdrawal.count({ where: { status: 'pending' } });
    const recentTransactions = await prisma.transaction.findMany({
      orderBy: { createdAt: 'desc' },
      take: 20,
      include: { user: { select: { username: true, email: true } } },
    });
    const recentUsers = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
      select: { id: true, username: true, email: true, role: true, createdAt: true, totalDeposited: true },
    });

    return NextResponse.json({
      stats: {
        totalUsers,
        totalDeposits: stats?.totalDeposits || 0,
        totalWithdrawals: stats?.totalWithdrawals || 0,
        totalProfit: stats?.totalProfit || 0,
        activeInvestments: stats?.activeInvestments || 0,
        pendingDeposits,
        pendingWithdrawals,
      },
      recentTransactions,
      recentUsers,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}
