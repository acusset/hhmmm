"use client";

import { registerAction, type RegisterState } from "@/app/actions/auth";
import {
  Button,
  Field,
  Fieldset,
  Input,
  Link,
  Stack,
  Text,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { useActionState } from "react";

const initialState: RegisterState = {};

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(
    registerAction,
    initialState,
  );

  return (
    <form action={formAction}>
      <Fieldset.Root>
        <Stack gap="4">
          <Field.Root invalid={!!state.fieldErrors?.name}>
            <Field.Label>Your name</Field.Label>
            <Input name="name" autoComplete="name" required />
            {state.fieldErrors?.name && (
              <Field.ErrorText>{state.fieldErrors.name}</Field.ErrorText>
            )}
          </Field.Root>

          <Field.Root invalid={!!state.fieldErrors?.email}>
            <Field.Label>Email</Field.Label>
            <Input name="email" type="email" autoComplete="email" required />
            {state.fieldErrors?.email && (
              <Field.ErrorText>{state.fieldErrors.email}</Field.ErrorText>
            )}
          </Field.Root>

          <Field.Root invalid={!!state.fieldErrors?.password}>
            <Field.Label>Password</Field.Label>
            <Input
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
            />
            {state.fieldErrors?.password && (
              <Field.ErrorText>{state.fieldErrors.password}</Field.ErrorText>
            )}
          </Field.Root>

          <Field.Root invalid={!!state.fieldErrors?.householdName}>
            <Field.Label>Household name</Field.Label>
            <Input
              name="householdName"
              placeholder="e.g. The Smith Family"
              required
            />
            <Field.HelperText>
              You can invite others to this household once your account is set
              up.
            </Field.HelperText>
            {state.fieldErrors?.householdName && (
              <Field.ErrorText>
                {state.fieldErrors.householdName}
              </Field.ErrorText>
            )}
          </Field.Root>

          {state.error && (
            <Text color="fg.error" fontSize="sm">
              {state.error}
            </Text>
          )}

          <Button type="submit" colorPalette="brand" loading={pending}>
            Create account
          </Button>

          <Text fontSize="sm" color="fg.muted">
            Already have an account?{" "}
            <Link asChild color="brand.fg">
              <NextLink href="/login">Log in</NextLink>
            </Link>
          </Text>
        </Stack>
      </Fieldset.Root>
    </form>
  );
}
