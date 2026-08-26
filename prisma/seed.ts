import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "demo@hhhhhhmm.app";
  const passwordHash = await bcrypt.hash("password123", 12);

  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: "Demo User",
      passwordHash,
      memberships: {
        create: {
          role: "OWNER",
          household: { create: { name: "The Demo Household" } },
        },
      },
    },
    include: { memberships: { include: { household: true } } },
  });

  const householdId = user.memberships[0].householdId;

  const pet = await prisma.pet.upsert({
    where: { id: "demo-pet-biscuit" },
    update: {},
    create: {
      id: "demo-pet-biscuit",
      name: "Biscuit",
      species: "DOG",
      breed: "Golden Retriever",
      colorTag: "orange",
      householdId,
    },
  });

  const existingEntries = await prisma.qolEntry.count({ where: { petId: pet.id } });
  if (existingEntries === 0) {
    const now = Date.now();
    const week = 7 * 24 * 60 * 60 * 1000;
    const samples = [
      { hurt: 9, hunger: 8, hydration: 9, hygiene: 8, happiness: 9, mobility: 8, moreGoodDays: 9 },
      { hurt: 8, hunger: 8, hydration: 8, hygiene: 8, happiness: 8, mobility: 7, moreGoodDays: 8 },
      { hurt: 7, hunger: 7, hydration: 8, hygiene: 7, happiness: 7, mobility: 6, moreGoodDays: 7 },
      { hurt: 6, hunger: 6, hydration: 7, hygiene: 6, happiness: 7, mobility: 5, moreGoodDays: 6 },
      { hurt: 6, hunger: 7, hydration: 7, hygiene: 6, happiness: 7, mobility: 6, moreGoodDays: 7 },
      { hurt: 7, hunger: 7, hydration: 7, hygiene: 7, happiness: 8, mobility: 6, moreGoodDays: 7 },
    ];

    for (let i = 0; i < samples.length; i++) {
      await prisma.qolEntry.create({
        data: {
          petId: pet.id,
          loggedById: user.id,
          entryDate: new Date(now - (samples.length - 1 - i) * week),
          ...samples[i],
        },
      });
    }
  }

  console.log(`Seeded demo user: ${email} / password123`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
