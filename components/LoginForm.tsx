"use client";

import { loginAction, type LoginState } from "@/app/actions/auth";
import { Button, Field, Fieldset, Input, Link, Stack, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import { useActionState } from "react";

const initialState: LoginState = {};

export function LoginForm({ callbackUrl }: { callbackUrl: string }) {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction}>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      <Fieldset.Root>
        <Stack gap="4">
          <Field.Root>
            <Field.Label>Email</Field.Label>
            <Input name="email" type="email" autoComplete="email" required />
          </Field.Root>
          <Field.Root>
            <Field.Label>Password</Field.Label>
            <Input name="password" type="password" autoComplete="current-password" required />
          </Field.Root>

          {state.error && (
            <Text color="fg.error" fontSize="sm">
              {state.error}
            </Text>
          )}

          <Button type="submit" colorPalette="brand" loading={pending}>
            Log in
          </Button>

          <Text fontSize="sm" color="fg.muted">
            Don&apos;t have an account?{" "}
            <Link asChild color="brand.fg">
              <NextLink href="/register">Create one</NextLink>
            </Link>
          </Text>
        </Stack>
      </Fieldset.Root>
    </form>
  );
}
