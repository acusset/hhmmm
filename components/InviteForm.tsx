"use client";

import { useActionState } from "react";
import { Button, Field, HStack, Input, Stack, Text } from "@chakra-ui/react";
import { sendInviteAction, type InviteFormState } from "@/app/actions/invites";

const initialState: InviteFormState = {};

export function InviteForm({ householdId }: { householdId: string }) {
  const [state, formAction, pending] = useActionState(sendInviteAction, initialState);

  return (
    <form action={formAction}>
      <input type="hidden" name="householdId" value={householdId} />
      <Stack gap="3">
        <Field.Root invalid={!!state.fieldErrors?.email}>
          <Field.Label>Invite someone by email</Field.Label>
          <HStack>
            <Input name="email" type="email" placeholder="name@example.com" required />
            <Button type="submit" colorPalette="brand" loading={pending} flexShrink={0}>
              Send invite
            </Button>
          </HStack>
          {state.fieldErrors?.email && (
            <Field.ErrorText>{state.fieldErrors.email}</Field.ErrorText>
          )}
        </Field.Root>

        {state.error && (
          <Text color="fg.error" fontSize="sm">
            {state.error}
          </Text>
        )}
        {state.success && !state.inviteUrl && (
          <Text color="green.fg" fontSize="sm">
            Invite sent!
          </Text>
        )}
        {state.success && state.inviteUrl && (
          <Stack gap="1">
            <Text color="green.fg" fontSize="sm">
              Invite created. No email provider is configured, so share this link directly:
            </Text>
            <Text fontSize="sm" fontFamily="mono" wordBreak="break-all" color="fg.muted">
              {state.inviteUrl}
            </Text>
          </Stack>
        )}
      </Stack>
    </form>
  );
}
