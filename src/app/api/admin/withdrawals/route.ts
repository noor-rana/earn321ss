import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  try {
    await requireAdmin();
    const withdrawals = await prisma.withdrawal.findMany({
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { username: true, email: true } } },
    });
    return NextResponse.json({ withdrawals });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

export async function POST(req: Request) {
  try {
    const admin = await requireAdmin();
    const { withdrawalId, action } = await req.json();

    const withdrawal = await prisma.withdrawal.findUnique({ where: { id: withdrawalId } });
    if (!withdrawal) {
      return NextResponse.json({ error: 'Withdrawal not found' }, { status: 404 });
    }

    if (action === 'approve') {
      await prisma.withdrawal.update({
        where: { id: withdrawalId },
        data: { status: 'approved', adminId: admin.id },
      });

      await prisma.user.update({
        where: { id: withdrawal.userId },
        data: { totalWithdrawn: { increment: withdrawal.amount } },
      });

      await prisma.transaction.create({
        data: {
          userId: withdrawal.userId,
          type: 'withdrawal',
          amount: -withdrawal.amount,
          description: 'Withdrawal approved and processed',
          status: 'completed',
          referenceId: withdrawal.id,
        },
      });

      await prisma.notification.create({
        data: {
          userId: withdrawal.userId,
          title: 'Withdrawal Approved',
          message: `Your withdrawal of $${withdrawal.amount} has been approved and is being processed.`,
          type: 'success',
        },
      });

      await prisma.siteStats.update({
        where: { id: 'default' },
        data: { totalWithdrawals: { increment: withdrawal.amount } },
      });
    } else if (action === 'reject') {
      await prisma.withdrawal.update({
        where: { id: withdrawalId },
        data: { status: 'rejected', adminId: admin.id },
      });

      await prisma.user.update({
        where: { id: withdrawal.userId },
        data: { balance: { increment: withdrawal.amount } },
      });

      await prisma.notification.create({
        data: {
          userId: withdrawal.userId,
          title: 'Withdrawal Rejected',
          message: `Your withdrawal of $${withdrawal.amount} has been rejected. The amount has been returned to your balance.`,
          type: 'error',
        },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}
