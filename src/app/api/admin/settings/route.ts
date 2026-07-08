import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET() {
  try {
    const user = await requireAuth();
    if (user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const settings = await prisma.setting.findMany({
      where: { key: { startsWith: 'wallet_' } },
    });

    const walletAddresses: Record<string, string> = {};
    for (const s of settings) {
      const network = s.key.replace('wallet_', '');
      walletAddresses[network] = s.value;
    }

    return NextResponse.json({ walletAddresses });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

export async function PUT(req: Request) {
  try {
    const user = await requireAuth();
    if (user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const body = await req.json();
    const { network, address } = body;

    if (!network || !address) {
      return NextResponse.json({ error: 'Network and address are required' }, { status: 400 });
    }

    await prisma.setting.upsert({
      where: { key: `wallet_${network}` },
      update: { value: address },
      create: { key: `wallet_${network}`, value: address },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
