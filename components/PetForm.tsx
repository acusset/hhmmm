"use client";

import { createPetAction, type PetFormState } from "@/app/actions/pets";
import {
  Button,
  Field,
  Fieldset,
  Input,
  NativeSelect,
  Stack,
  Text,
  Textarea,
} from "@chakra-ui/react";
import { useActionState } from "react";

const initialState: PetFormState = {};

const COLOR_TAGS = ["teal", "purple", "orange", "blue", "pink", "green"];

export function PetForm({
  households,
  defaultHouseholdId,
}: {
  households: { id: string; name: string }[];
  defaultHouseholdId?: string;
}) {
  const [state, formAction, pending] = useActionState(createPetAction, initialState);

  return (
    <form action={formAction}>
      <Fieldset.Root>
        <Stack gap="4">
          {households.length > 1 && (
            <Field.Root>
              <Field.Label>Household</Field.Label>
              <NativeSelect.Root>
                <NativeSelect.Field name="householdId" defaultValue={defaultHouseholdId}>
                  {households.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.name}
                    </option>
                  ))}
                </NativeSelect.Field>
                <NativeSelect.Indicator />
              </NativeSelect.Root>
            </Field.Root>
          )}
          {households.length === 1 && (
            <input type="hidden" name="householdId" value={households[0].id} />
          )}

          <Field.Root invalid={!!state.fieldErrors?.name}>
            <Field.Label>Pet&apos;s name</Field.Label>
            <Input name="name" required />
            {state.fieldErrors?.name && <Field.ErrorText>{state.fieldErrors.name}</Field.ErrorText>}
          </Field.Root>

          <Field.Root>
            <Field.Label>Species</Field.Label>
            <NativeSelect.Root>
              <NativeSelect.Field name="species" defaultValue="DOG">
                <option value="DOG">Dog</option>
                <option value="CAT">Cat</option>
                <option value="OTHER">Other</option>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>

          <Field.Root>
            <Field.Label>Breed (optional)</Field.Label>
            <Input name="breed" />
          </Field.Root>

          <Field.Root>
            <Field.Label>Birth date (optional)</Field.Label>
            <Input name="birthDate" type="date" />
          </Field.Root>

          <Field.Root>
            <Field.Label>Color tag</Field.Label>
            <NativeSelect.Root>
              <NativeSelect.Field name="colorTag" defaultValue="teal">
                {COLOR_TAGS.map((c) => (
                  <option key={c} value={c}>
                    {c[0].toUpperCase() + c.slice(1)}
                  </option>
                ))}
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
            <Field.HelperText>Used to color-code this pet across the app.</Field.HelperText>
          </Field.Root>

          <Field.Root>
            <Field.Label>Notes (optional)</Field.Label>
            <Textarea name="notes" rows={3} />
          </Field.Root>

          {state.error && (
            <Text color="fg.error" fontSize="sm">
              {state.error}
            </Text>
          )}

          <Button type="submit" colorPalette="brand" loading={pending}>
            Add pet
          </Button>
        </Stack>
      </Fieldset.Root>
    </form>
  );
}
