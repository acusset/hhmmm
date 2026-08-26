import NextLink from "next/link";
import { Badge, Box, HStack, Heading, LinkBox, LinkOverlay, Stack, Text } from "@chakra-ui/react";
import type { Pet, QolEntry } from "@prisma/client";
import { qolStatus, qolTotal, QOL_TOTAL_MAX } from "@/lib/qol";

const SPECIES_EMOJI: Record<string, string> = {
  DOG: "🐶",
  CAT: "🐱",
  OTHER: "🐾",
};

export function PetCard({ pet }: { pet: Pet & { qolEntries: QolEntry[] } }) {
  const latest = pet.qolEntries[0];
  const total = latest ? qolTotal(latest) : null;
  const status = total !== null ? qolStatus(total) : null;

  return (
    <LinkBox
      borderWidth="1px"
      rounded="xl"
      p="5"
      bg={{ base: "white", _dark: "gray.950" }}
      transition="box-shadow 0.15s"
      _hover={{ shadow: "md" }}
    >
      <Stack gap="3">
        <HStack justify="space-between" align="start">
          <HStack gap="2">
            <Text fontSize="2xl">{SPECIES_EMOJI[pet.species] ?? "🐾"}</Text>
            <Box>
              <LinkOverlay asChild>
                <NextLink href={`/dashboard/pets/${pet.id}`}>
                  <Heading size="md">{pet.name}</Heading>
                </NextLink>
              </LinkOverlay>
              {pet.breed && (
                <Text fontSize="sm" color="fg.muted">
                  {pet.breed}
                </Text>
              )}
            </Box>
          </HStack>
        </HStack>

        {status ? (
          <HStack justify="space-between">
            <Badge colorPalette={status.colorPalette} size="lg">
              {status.label}
            </Badge>
            <Text fontSize="sm" color="fg.muted">
              {total} / {QOL_TOTAL_MAX}
            </Text>
          </HStack>
        ) : (
          <Text fontSize="sm" color="fg.muted">
            No check-ins logged yet
          </Text>
        )}
      </Stack>
    </LinkBox>
  );
}
