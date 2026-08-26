import "server-only";
import { prisma } from "@/lib/prisma";

export async function getHouseholdsForUser(userId: string) {
  return prisma.household.findMany({
    where: { memberships: { some: { userId } } },
    include: {
      memberships: { include: { user: true } },
      pets: {
        include: {
          qolEntries: {
            orderBy: { entryDate: "desc" },
            take: 1,
          },
        },
        orderBy: { createdAt: "asc" },
      },
    },
    orderBy: { createdAt: "asc" },
  });
}

export async function getHouseholdForUser(householdId: string, userId: string) {
  return prisma.household.findFirst({
    where: { id: householdId, memberships: { some: { userId } } },
    include: {
      memberships: { include: { user: true }, orderBy: { createdAt: "asc" } },
      invites: { where: { status: "PENDING" }, orderBy: { createdAt: "desc" } },
      pets: { orderBy: { createdAt: "asc" } },
    },
  });
}

export async function getPetForUser(petId: string, userId: string) {
  return prisma.pet.findFirst({
    where: { id: petId, household: { memberships: { some: { userId } } } },
    include: {
      household: { include: { memberships: true } },
      qolEntries: {
        orderBy: { entryDate: "desc" },
        include: { loggedBy: { select: { name: true, email: true } } },
      },
    },
  });
}

export async function isHouseholdOwner(householdId: string, userId: string) {
  const membership = await prisma.membership.findUnique({
    where: { userId_householdId: { userId, householdId } },
  });
  return membership?.role === "OWNER";
}
