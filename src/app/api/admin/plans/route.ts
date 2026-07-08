import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(1),
  minAmount: z.number().positive(),
  maxAmount: z.number().positive(),
  dailyProfit: z.number().positive(),
  duration: z.number().positive(),
  description: z.string().optional(),
});

export async function GET() {
  try {
    await requireAdmin();
    const plans = await prisma.investmentPlan.findMany({ orderBy: { minAmount: 'asc' } });
    return NextResponse.json({ plans });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();

    if (body.action === 'toggle') {
      const plan = await prisma.investmentPlan.findUnique({ where: { id: body.planId } });
      if (!plan) return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
      await prisma.investmentPlan.update({
        where: { id: body.planId },
        data: { isActive: !plan.isActive },
      });
      return NextResponse.json({ success: true });
    }

    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    const plan = await prisma.investmentPlan.create({ data: parsed.data });
    return NextResponse.json({ success: true, plan });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 401 });
  }
}
