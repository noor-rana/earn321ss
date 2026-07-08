import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST() {
  try {
    const activeInvestments = await prisma.investment.findMany({
      where: {
        status: 'active',
        remainingDays: { gt: 0 },
      },
      include: { plan: true },
    });

    for (const investment of activeInvestments) {
      const profit = investment.dailyProfit;

      await prisma.user.update({
        where: { id: investment.userId },
        data: {
          balance: { increment: profit },
          totalProfit: { increment: profit },
          todayProfit: { increment: profit },
        },
      });

      await prisma.investment.update({
        where: { id: investment.id },
        data: {
          totalProfit: { increment: profit },
          remainingDays: { decrement: 1 },
          lastProfitDate: new Date(),
          ...(investment.remainingDays <= 1 ? { status: 'completed' } : {}),
        },
      });

      await prisma.transaction.create({
        data: {
          userId: investment.userId,
          type: 'profit',
          amount: profit,
          description: `Daily profit from ${investment.plan?.name || 'Investment'} plan`,
          status: 'completed',
          referenceId: investment.id,
        },
      });
    }

    return NextResponse.json({
      success: true,
      processed: activeInvestments.length,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
