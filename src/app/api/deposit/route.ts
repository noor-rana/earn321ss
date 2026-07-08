import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { generateOrderId } from '@/lib/utils';
import { z } from 'zod';

const createSchema = z.object({
  amount: z.number().positive(),
  network: z.string(),
});

async function getWalletAddresses(): Promise<Record<string, string>> {
  const settings = await prisma.setting.findMany({
    where: { key: { startsWith: 'wallet_' } },
  });
  const map: Record<string, string> = {};
  for (const s of settings) {
    const network = s.key.replace('wallet_', '').replace(/-/g, '-');
    map[network] = s.value;
  }
  return map;
}

export async function GET() {
  try {
    const user = await requireAuth();
    const deposits = await prisma.deposit.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
    });

    const walletAddresses = await getWalletAddresses();

    return NextResponse.json({ deposits, walletAddresses });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireAuth();
    const body = await req.json();
    const parsed = createSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    const { amount, network } = parsed.data;
    const walletMap = await getWalletAddresses();

    const order = await prisma.deposit.create({
      data: {
        userId: user.id,
        orderId: generateOrderId(),
        amount,
        network,
        walletAddress: walletMap[network] || 'Wallet address not configured',
        status: 'pending',
      },
    });

    return NextResponse.json({ success: true, deposit: order });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}
