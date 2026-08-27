"use server";

import { auth } from "@/lib/auth";
import { sendInviteEmail } from "@/lib/mail";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

const inviteSchema = z.object({
  email: z.string().trim().toLowerCase().email("Please enter a valid email"),
  householdId: z.string().min(1),
});

export type InviteFormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  success?: boolean;
  inviteUrl?: string;
};

async function getBaseUrl() {
  if (process.env.NEXTAUTH_URL) return process.env.NEXTAUTH_URL;
  const h = await headers();
  const host = h.get("host");
  const protocol = host?.startsWith("localhost") ? "http" : "https";
  return `${protocol}://${host}`;
}

export async function sendInviteAction(
  _prevState: InviteFormState,
  formData: FormData,
): Promise<InviteFormState> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const parsed = inviteSchema.safeParse({
    email: formData.get("email"),
    householdId: formData.get("householdId"),
  });
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[String(issue.path[0])] = issue.message;
    }
    return { fieldErrors };
  }
  const { email, householdId } = parsed.data;

  const [membership, household] = await Promise.all([
    prisma.membership.findUnique({
      where: { userId_householdId: { userId: session.user.id, householdId } },
    }),
    prisma.household.findUnique({ where: { id: householdId } }),
  ]);
  if (!membership || !household) {
    return { error: "You don't have access to that household" };
  }

  const alreadyMember = await prisma.membership.findFirst({
    where: { householdId, user: { email } },
  });
  if (alreadyMember) {
    return { fieldErrors: { email: "This person is already a member" } };
  }

  const invite = await prisma.invite.create({
    data: {
      email,
      householdId,
      invitedById: session.user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  const baseUrl = await getBaseUrl();
  const inviteUrl = `${baseUrl}/invite/${invite.token}`;

  const result = await sendInviteEmail({
    to: email,
    householdName: household.name,
    inviterName:
      session.user.name || session.user.email || "A household member",
    inviteUrl,
  });

  revalidatePath(`/dashboard/households/${householdId}`);
  return { success: true, inviteUrl: result.delivered ? undefined : inviteUrl };
}

export async function revokeInviteAction(
  inviteId: string,
  householdId: string,
) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const membership = await prisma.membership.findUnique({
    where: { userId_householdId: { userId: session.user.id, householdId } },
  });
  if (membership?.role !== "OWNER") return;

  await prisma.invite.update({
    where: { id: inviteId },
    data: { status: "REVOKED" },
  });
  revalidatePath(`/dashboard/households/${householdId}`);
}

export type AcceptInviteState = {
  error?: string;
};

export async function acceptInviteAction(
  token: string,
  _prevState: AcceptInviteState,
): Promise<AcceptInviteState> {
  const session = await auth();
  if (!session?.user?.id) redirect(`/login?callbackUrl=/invite/${token}`);

  const invite = await prisma.invite.findUnique({ where: { token } });
  if (!invite || invite.status !== "PENDING") {
    return { error: "This invite is no longer valid." };
  }
  if (invite.expiresAt < new Date()) {
    return { error: "This invite has expired." };
  }
  if (invite.email !== session.user.email?.toLowerCase()) {
    return {
      error: `This invite was sent to ${invite.email}. Log in with that email to accept it.`,
    };
  }

  await prisma.$transaction([
    prisma.membership.upsert({
      where: {
        userId_householdId: {
          userId: session.user.id,
          householdId: invite.householdId,
        },
      },
      create: {
        userId: session.user.id,
        householdId: invite.householdId,
        role: "MEMBER",
      },
      update: {},
    }),
    prisma.invite.update({
      where: { id: invite.id },
      data: { status: "ACCEPTED" },
    }),
  ]);

  revalidatePath("/dashboard");
  redirect(`/dashboard/households/${invite.householdId}`);
}
