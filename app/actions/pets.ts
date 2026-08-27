"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { QOL_CATEGORIES, QOL_MAX, QOL_MIN } from "@/lib/qol";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const petSchema = z.object({
  name: z.string().trim().min(1, "Please name your pet").max(60),
  species: z.enum(["DOG", "CAT", "OTHER"]),
  breed: z.string().trim().max(100).optional(),
  birthDate: z.string().optional(),
  colorTag: z.string().trim().min(1).max(20),
  notes: z.string().trim().max(1000).optional(),
  householdId: z.string().min(1),
});

export type PetFormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
};

export async function createPetAction(
  _prevState: PetFormState,
  formData: FormData,
): Promise<PetFormState> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const parsed = petSchema.safeParse({
    name: formData.get("name"),
    species: formData.get("species"),
    breed: formData.get("breed") || undefined,
    birthDate: formData.get("birthDate") || undefined,
    colorTag: formData.get("colorTag") || "teal",
    notes: formData.get("notes") || undefined,
    householdId: formData.get("householdId"),
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[String(issue.path[0])] = issue.message;
    }
    return { fieldErrors };
  }

  const { householdId, ...data } = parsed.data;

  const membership = await prisma.membership.findUnique({
    where: { userId_householdId: { userId: session.user.id, householdId } },
  });
  if (!membership) {
    return { error: "You don't have access to that household" };
  }

  const pet = await prisma.pet.create({
    data: {
      ...data,
      birthDate: data.birthDate ? new Date(data.birthDate) : null,
      householdId,
    },
  });

  revalidatePath("/dashboard");
  redirect(`/dashboard/pets/${pet.id}`);
}

const score = () => z.coerce.number().int().min(QOL_MIN).max(QOL_MAX);

const qolEntrySchema = z.object({
  petId: z.string().min(1),
  entryDate: z.string().min(1, "Please choose a date"),
  notes: z.string().trim().max(1000).optional(),
  hurt: score(),
  hunger: score(),
  hydration: score(),
  hygiene: score(),
  happiness: score(),
  mobility: score(),
  moreGoodDays: score(),
});

export type QolEntryFormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  success?: boolean;
};

export async function logQolEntryAction(
  _prevState: QolEntryFormState,
  formData: FormData,
): Promise<QolEntryFormState> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const raw: Record<string, unknown> = {
    petId: formData.get("petId"),
    entryDate: formData.get("entryDate"),
    notes: formData.get("notes") || undefined,
  };
  for (const c of QOL_CATEGORIES) raw[c.key] = formData.get(c.key);

  const parsed = qolEntrySchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[String(issue.path[0])] = issue.message;
    }
    return { fieldErrors };
  }

  const { petId, entryDate, notes, ...scores } = parsed.data;

  const pet = await prisma.pet.findFirst({
    where: {
      id: petId,
      household: { memberships: { some: { userId: session.user.id } } },
    },
  });
  if (!pet) return { error: "You don't have access to that pet" };

  await prisma.qolEntry.create({
    data: {
      petId,
      loggedById: session.user.id,
      entryDate: new Date(entryDate),
      notes,
      ...scores,
    },
  });

  revalidatePath(`/dashboard/pets/${petId}`);
  revalidatePath("/dashboard");
  return { success: true };
}
