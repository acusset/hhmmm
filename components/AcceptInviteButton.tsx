"use client";

import { useActionState } from "react";
import { Button, Stack, Text } from "@chakra-ui/react";
import { acceptInviteAction, type AcceptInviteState } from "@/app/actions/invites";

const initialState: AcceptInviteState = {};

export function AcceptInviteButton({ token }: { token: string }) {
  const [state, formAction, pending] = useActionState(
    acceptInviteAction.bind(null, token),
    initialState,
  );

  return (
    <form action={formAction}>
      <Stack gap="3">
        {state.error && (
          <Text color="fg.error" fontSize="sm">
            {state.error}
          </Text>
        )}
        <Button type="submit" colorPalette="brand" loading={pending}>
          Accept invite
        </Button>
      </Stack>
    </form>
  );
}
