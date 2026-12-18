import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const DEMO_HABITS = [
  { name: 'Morning Run', category: 'Health & Fitness', icon: 'directions_run', color: '#006c49', reminderTime: '06:30' },
  { name: 'Daily Reading', category: 'Learning', icon: 'menu_book', color: '#0058be', reminderTime: '20:00' },
  { name: 'Drink Water', category: 'Health & Fitness', icon: 'water_drop', color: '#10b981', reminderTime: '09:00' },
  { name: 'Meditation', category: 'Mindfulness', icon: 'self_improvement', color: '#e29100', reminderTime: '07:00' },
  { name: 'Evening Journal', category: 'Mindfulness', icon: 'auto_stories', color: '#855300', reminderTime: '21:00' },
];

function getDateString(daysAgo: number): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
}

async function main() {
  console.log('🌱 Starting seed...');

  // Clean existing data
  await prisma.habitLog.deleteMany();
  await prisma.habit.deleteMany();
  await prisma.user.deleteMany();

  // Create demo user
  const passwordHash = await bcrypt.hash('password123', 10);
  const user = await prisma.user.create({
    data: {
      email: 'demo@kineticgrowth.app',
      passwordHash,
      name: 'Alex Chen',
    },
  });
  console.log(`✅ Created demo user: ${user.email}`);

  // Create habits
  const habits = await Promise.all(
    DEMO_HABITS.map((habit) =>
      prisma.habit.create({
        data: {
          userId: user.id,
          ...habit,
          frequency: 'daily',
        },
      })
    )
  );
  console.log(`✅ Created ${habits.length} habits`);

  // Seed 30 days of logs with realistic completion rates
  const completionRates = [0.9, 0.85, 0.95, 0.80, 0.75]; // per habit
  let totalLogs = 0;

  for (let dayAgo = 30; dayAgo >= 0; dayAgo--) {
    const dateStr = getDateString(dayAgo);

    for (let i = 0; i < habits.length; i++) {
      const habit = habits[i];
      const rate = completionRates[i];

      // Skip today's entries (user will complete them fresh)
      if (dayAgo === 0) continue;

      const completed = Math.random() < rate;
      const completedAt = completed
        ? new Date(`${dateStr}T${habit.reminderTime || '08:00'}:00.000Z`)
        : null;

      await prisma.habitLog.upsert({
        where: { habitId_date: { habitId: habit.id, date: dateStr } },
        update: {},
        create: {
          habitId: habit.id,
          date: dateStr,
          completed,
          completedAt,
        },
      });
      totalLogs++;
    }
  }

  console.log(`✅ Created ${totalLogs} habit logs (30 days of history)`);
  console.log('');
  console.log('🚀 Demo credentials:');
  console.log('   Email:    demo@kineticgrowth.app');
  console.log('   Password: password123');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
