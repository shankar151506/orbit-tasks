const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("demo123", 8);
  const user = await prisma.user.upsert({
    where: { email: "demo@orbit.dev" },
    update: {},
    create: {
      email: "demo@orbit.dev",
      name: "Demo Commander",
      password,
    },
  });

  await prisma.task.deleteMany({ where: { userId: user.id } });

  const samples = [
    {
      title: "Plan Q2 product roadmap",
      description: "Align with design and engineering on priorities",
      status: "IN_PROGRESS",
      priority: "HIGH",
    },
    {
      title: "Review pull requests",
      description: "Focus on auth and API modules",
      status: "TODO",
      priority: "MEDIUM",
    },
    {
      title: "Ship landing page redesign",
      status: "DONE",
      priority: "LOW",
    },
    {
      title: "Fix production incident",
      description: "Database connection pool exhaustion",
      status: "TODO",
      priority: "URGENT",
    },
  ];

  for (const s of samples) {
    await prisma.task.create({
      data: { ...s, userId: user.id },
    });
  }

  console.log("Seeded demo user: demo@orbit.dev / demo123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
