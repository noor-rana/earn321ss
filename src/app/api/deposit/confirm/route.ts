import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { z } from 'zod';

const schema = z.object({
  depositId: z.string(),
  transactionHash: z.string().min(1),
  amount: z.number().positive(),
  network: z.string(),
  screenshot: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const user = await requireAuth();
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    const { depositId, transactionHash, amount, network, screenshot } = parsed.data;

    const deposit = await prisma.deposit.findFirst({
      where: { id: depositId, userId: user.id, status: 'pending' },
    });

    if (!deposit) {
      return NextResponse.json({ error: 'Deposit not found' }, { status: 404 });
    }

    await prisma.deposit.update({
      where: { id: depositId },
      data: { transactionHash, screenshot: screenshot || null, status: 'pending' },
    });

    return NextResponse.json({ success: true, message: 'Deposit submitted for review' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}
