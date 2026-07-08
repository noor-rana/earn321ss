import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET() {
  try {
    const user = await requireAuth();

    const referrals = await prisma.user.findMany({
      where: { referredBy: user.id },
      select: {
        id: true,
        username: true,
        email: true,
        createdAt: true,
        totalDeposited: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    const stats = {
      totalReferrals: referrals.length,
      activeReferrals: referrals.filter((r) => r.totalDeposited > 0).length,
      referralEarnings: user.referralEarnings,
      referralCode: user.referralCode,
    };

    return NextResponse.json({ referrals, stats });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}
