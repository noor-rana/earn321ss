import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('admin123', 12);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@earnpk.com' },
    update: {},
    create: {
      email: 'admin@earnpk.com',
      username: 'admin',
      password: adminPassword,
      fullName: 'Admin',
      role: 'admin',
      referralCode: 'ADMIN001',
      balance: 10000,
      emailVerified: true,
    },
  });

  const plans = [
    { name: 'Starter', minAmount: 10, maxAmount: 10, dailyProfit: 3, duration: 65, description: 'Perfect for beginners' },
    { name: 'Basic', minAmount: 20, maxAmount: 20, dailyProfit: 6, duration: 65, description: 'Great start for small investors' },
    { name: 'Silver', minAmount: 30, maxAmount: 30, dailyProfit: 9, duration: 65, description: 'Balanced investment option' },
    { name: 'Gold', minAmount: 40, maxAmount: 40, dailyProfit: 12, duration: 65, description: 'Premium investment plan' },
    { name: 'VIP', minAmount: 50, maxAmount: 50, dailyProfit: 15, duration: 65, description: 'Exclusive VIP plan' },
  ];

  for (const plan of plans) {
    await prisma.investmentPlan.upsert({
      where: { name: plan.name },
      update: {},
      create: plan,
    });
  }

  await prisma.siteStats.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      totalUsers: 1,
      totalDeposits: 0,
      totalWithdrawals: 0,
      totalProfit: 0,
      activeInvestments: 0,
    },
  });

  const walletAddresses = {
    'wallet_USDT-TRC20': 'TGncGVCaCnXKxuaeTZLiUFnmNU6p4xikzB',
    'wallet_USDT-BEP20': '0xc1dFB1A15CdC8CA0e95ABD0aEf8F997E05B212d3',
    'wallet_BNB': '0xc1dFB1A15CdC8CA0e95ABD0aEf8F997E05B212d3',
  };

  for (const [key, value] of Object.entries(walletAddresses)) {
    await prisma.setting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }

  console.log('Seed completed successfully');
  console.log('Admin login: admin@earnpk.com / admin123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
