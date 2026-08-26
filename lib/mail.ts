import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function sendInviteEmail(opts: {
  to: string;
  householdName: string;
  inviterName: string;
  inviteUrl: string;
}) {
  const { to, householdName, inviterName, inviteUrl } = opts;

  if (!resend) {
    // No email provider configured — the invite link is still created and
    // shown in the dashboard UI so the inviter can share it manually.
    console.info(`[mail] Invite for ${to} to join "${householdName}": ${inviteUrl}`);
    return { delivered: false as const };
  }

  await resend.emails.send({
    from: process.env.EMAIL_FROM || "HHHHHHMM <onboarding@resend.dev>",
    to,
    subject: `${inviterName} invited you to join "${householdName}" on HHHHHHMM`,
    html: `
      <p>${inviterName} invited you to help track quality of life for pets in the <strong>${householdName}</strong> household.</p>
      <p><a href="${inviteUrl}">Accept the invite</a></p>
      <p>This link expires in 7 days.</p>
    `,
  });
  return { delivered: true as const };
}
