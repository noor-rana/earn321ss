import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  try {
    await requireAdmin();
    const deposits = await prisma.deposit.findMany({
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { username: true, email: true } } },
    });
    return NextResponse.json({ deposits });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

export async function POST(req: Request) {
  try {
    const admin = await requireAdmin();
    const { depositId, action } = await req.json();

    const deposit = await prisma.deposit.findUnique({ where: { id: depositId } });
    if (!deposit) {
      return NextResponse.json({ error: 'Deposit not found' }, { status: 404 });
    }

    if (action === 'approve') {
      await prisma.deposit.update({
        where: { id: depositId },
        data: { status: 'approved', adminId: admin.id },
      });

      await prisma.user.update({
        where: { id: deposit.userId },
        data: {
          balance: { increment: deposit.amount },
          totalDeposited: { increment: deposit.amount },
        },
      });

      await prisma.transaction.create({
        data: {
          userId: deposit.userId,
          type: 'deposit',
          amount: deposit.amount,
          description: `Deposit approved - Order #${deposit.orderId}`,
          status: 'completed',
          referenceId: deposit.id,
        },
      });

      await prisma.notification.create({
        data: {
          userId: deposit.userId,
          title: 'Deposit Approved',
          message: `Your deposit of $${deposit.amount} has been approved and added to your balance.`,
          type: 'success',
        },
      });

      await prisma.siteStats.update({
        where: { id: 'default' },
        data: { totalDeposits: { increment: deposit.amount } },
      });
    } else if (action === 'reject') {
      await prisma.deposit.update({
        where: { id: depositId },
        data: { status: 'rejected', adminId: admin.id },
      });

      await prisma.notification.create({
        data: {
          userId: deposit.userId,
          title: 'Deposit Rejected',
          message: `Your deposit of $${deposit.amount} has been rejected. Please contact support.`,
          type: 'error',
        },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}
