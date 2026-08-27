"use client";

import { logQolEntryAction, type QolEntryFormState } from "@/app/actions/pets";
import { QOL_CATEGORIES, type QolCategoryKey } from "@/lib/qol";
import {
  Button,
  Field,
  Fieldset,
  HStack,
  Input,
  Slider,
  Stack,
  Text,
  Textarea,
} from "@chakra-ui/react";
import { useActionState, useEffect, useRef, useState } from "react";

const initialState: QolEntryFormState = {};

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function defaultScores(): Record<QolCategoryKey, number> {
  return Object.fromEntries(QOL_CATEGORIES.map((c) => [c.key, 7])) as Record<
    QolCategoryKey,
    number
  >;
}

export function QolEntryForm({ petId }: { petId: string }) {
  const [state, formAction, pending] = useActionState(
    logQolEntryAction,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const [scores, setScores] =
    useState<Record<QolCategoryKey, number>>(defaultScores);
  const [handledState, setHandledState] = useState(state);

  if (state !== handledState) {
    setHandledState(state);
    if (state.success) {
      setScores(defaultScores());
    }
  }

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  return (
    <form action={formAction} ref={formRef}>
      <input type="hidden" name="petId" value={petId} />
      <Fieldset.Root>
        <Stack gap="5">
          <Field.Root maxW="xs">
            <Field.Label>Date</Field.Label>
            <Input
              name="entryDate"
              type="date"
              defaultValue={todayIso()}
              required
            />
          </Field.Root>

          <Stack gap="5">
            {QOL_CATEGORIES.map((c) => (
              <Field.Root key={c.key}>
                <HStack justify="space-between" w="full">
                  <Field.Label>{c.label}</Field.Label>
                  <Text fontSize="sm" fontWeight="semibold" color="brand.fg">
                    {scores[c.key]}
                  </Text>
                </HStack>
                <Field.HelperText mt="-1" mb="1">
                  {c.description}
                </Field.HelperText>
                <Slider.Root
                  name={c.key}
                  width="full"
                  min={0}
                  max={10}
                  step={1}
                  value={[scores[c.key]]}
                  onValueChange={(d) =>
                    setScores((prev) => ({ ...prev, [c.key]: d.value[0] }))
                  }
                >
                  <Slider.Control>
                    <Slider.Track>
                      <Slider.Range />
                    </Slider.Track>
                    <Slider.Thumb index={0}>
                      <Slider.HiddenInput />
                    </Slider.Thumb>
                  </Slider.Control>
                </Slider.Root>
              </Field.Root>
            ))}
          </Stack>

          <Field.Root>
            <Field.Label>Notes (optional)</Field.Label>
            <Textarea
              name="notes"
              rows={2}
              placeholder="Anything worth remembering about today"
            />
          </Field.Root>

          {state.error && (
            <Text color="fg.error" fontSize="sm">
              {state.error}
            </Text>
          )}
          {state.success && (
            <Text color="green.fg" fontSize="sm">
              Check-in logged.
            </Text>
          )}

          <Button type="submit" colorPalette="brand" loading={pending}>
            Log check-in
          </Button>
        </Stack>
      </Fieldset.Root>
    </form>
  );
}
