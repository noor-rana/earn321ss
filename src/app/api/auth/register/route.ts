import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { generateReferralCode } from '@/lib/utils';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  username: z.string().min(3),
  password: z.string().min(6),
  referralCode: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors[0].message }, { status: 400 });
    }

    const { email, username, password, referralCode } = parsed.data;

    const existingUser = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: existingUser.email === email ? 'Email already registered' : 'Username already taken' },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    let referredById: string | null = null;
    if (referralCode) {
      const referrer = await prisma.user.findUnique({ where: { referralCode } });
      if (referrer) referredById = referrer.id;
    }

    const user = await prisma.user.create({
      data: {
        email,
        username,
        password: hashedPassword,
        referralCode: generateReferralCode(),
        referredBy: referredById,
      },
    });

    await prisma.transaction.create({
      data: {
        userId: user.id,
        type: 'bonus',
        amount: 0,
        description: 'Account created',
        status: 'completed',
      },
    });

    await prisma.siteStats.update({
      where: { id: 'default' },
      data: { totalUsers: { increment: 1 } },
    });

    if (referredById) {
      await prisma.user.update({
        where: { id: referredById },
        data: { referralEarnings: { increment: 2 }, referralBonus: { increment: 2 } },
      });

      await prisma.transaction.create({
        data: {
          userId: referredById,
          type: 'referral',
          amount: 2,
          description: `Referral bonus from ${username}`,
          status: 'completed',
        },
      });
    }

    return NextResponse.json({ success: true, userId: user.id });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
