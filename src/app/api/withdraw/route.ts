import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { z } from 'zod';

const schema = z.object({
  walletAddress: z.string().min(1),
  network: z.string().min(1),
  amount: z.number().positive(),
});

export async function GET() {
  try {
    const user = await requireAuth();
    const withdrawals = await prisma.withdrawal.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ withdrawals });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireAuth();
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    const { walletAddress, network, amount } = parsed.data;

    if (amount < 1) {
      return NextResponse.json({ error: 'Minimum withdrawal is $1' }, { status: 400 });
    }

    if (user.balance < amount) {
      return NextResponse.json({ error: 'Insufficient balance' }, { status: 400 });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { balance: { decrement: amount } },
    });

    const withdrawal = await prisma.withdrawal.create({
      data: {
        userId: user.id,
        walletAddress,
        network,
        amount,
        status: 'pending',
      },
    });

    await prisma.transaction.create({
      data: {
        userId: user.id,
        type: 'withdrawal',
        amount: -amount,
        description: `Withdrawal to ${walletAddress.slice(0, 8)}... on ${network}`,
        status: 'pending',
        referenceId: withdrawal.id,
      },
    });

    return NextResponse.json({ success: true, withdrawal });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}
