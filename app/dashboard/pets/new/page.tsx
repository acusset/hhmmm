import { AppNavbar } from "@/components/AppNavbar";
import { PetForm } from "@/components/PetForm";
import { auth } from "@/lib/auth";
import { getHouseholdsForUser } from "@/lib/data";
import { Box, Container, Heading, Stack } from "@chakra-ui/react";

export const metadata = { title: "Add a pet" };

export default async function NewPetPage({
  searchParams,
}: {
  searchParams: Promise<{ householdId?: string }>;
}) {
  const session = await auth();
  const { householdId } = await searchParams;
  const households = await getHouseholdsForUser(session!.user.id);

  return (
    <>
      <AppNavbar />
      <Container maxW="md" py="10">
        <Stack gap="6">
          <Heading size="xl">Register a pet</Heading>
          <Box
            borderWidth="1px"
            rounded="xl"
            p="6"
            bg={{ base: "white", _dark: "gray.950" }}
          >
            <PetForm
              households={households.map((h) => ({ id: h.id, name: h.name }))}
              defaultHouseholdId={householdId}
            />
          </Box>
        </Stack>
      </Container>
    </>
  );
}
