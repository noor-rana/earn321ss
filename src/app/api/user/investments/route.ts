import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET() {
  try {
    const user = await requireAuth();
    const investments = await prisma.investment.findMany({
      where: { userId: user.id },
      include: { plan: true },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ investments });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireAuth();
    const { planId } = await req.json();

    const plan = await prisma.investmentPlan.findUnique({ where: { id: planId } });
    if (!plan || !plan.isActive) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 });
    }

    if (user.balance < plan.minAmount) {
      return NextResponse.json({ error: 'Insufficient balance' }, { status: 400 });
    }

    const endDate = new Date();
    endDate.setDate(endDate.getDate() + plan.duration);

    const investment = await prisma.investment.create({
      data: {
        userId: user.id,
        planId: plan.id,
        amount: plan.minAmount,
        dailyProfit: plan.dailyProfit,
        duration: plan.duration,
        remainingDays: plan.duration,
        endDate,
        status: 'active',
      },
    });

    await prisma.user.update({
      where: { id: user.id },
      data: {
        balance: { decrement: plan.minAmount },
        totalDeposited: { increment: plan.minAmount },
      },
    });

    await prisma.transaction.create({
      data: {
        userId: user.id,
        type: 'investment',
        amount: plan.minAmount,
        description: `Investment in ${plan.name} plan`,
        status: 'completed',
        referenceId: investment.id,
      },
    });

    await prisma.siteStats.update({
      where: { id: 'default' },
      data: { activeInvestments: { increment: 1 } },
    });

    return NextResponse.json({ success: true, investment });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}
