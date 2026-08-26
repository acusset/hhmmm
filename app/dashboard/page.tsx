import NextLink from "next/link";
import {
  Badge,
  Box,
  Button,
  Container,
  Heading,
  HStack,
  Icon,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { LuPlus, LuUsers } from "react-icons/lu";
import { AppNavbar } from "@/components/AppNavbar";
import { PetCard } from "@/components/PetCard";
import { auth } from "@/lib/auth";
import { getHouseholdsForUser } from "@/lib/data";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await auth();
  const households = await getHouseholdsForUser(session!.user.id);

  return (
    <>
      <AppNavbar />
      <Container maxW="6xl" py="10">
        <Stack gap="10">
          {households.map((household) => (
            <Stack key={household.id} gap="4">
              <HStack justify="space-between" wrap="wrap" gap="3">
                <Stack gap="1">
                  <Heading size="lg">{household.name}</Heading>
                  <HStack color="fg.muted" fontSize="sm" gap="1">
                    <Icon><LuUsers /></Icon>
                    <Text>
                      {household.memberships.length}{" "}
                      {household.memberships.length === 1 ? "member" : "members"}
                    </Text>
                  </HStack>
                </Stack>
                <HStack>
                  <Button asChild variant="outline" size="sm">
                    <NextLink href={`/dashboard/households/${household.id}`}>
                      Manage household
                    </NextLink>
                  </Button>
                  <Button asChild colorPalette="brand" size="sm">
                    <NextLink href={`/dashboard/pets/new?householdId=${household.id}`}>
                      <LuPlus /> Add a pet
                    </NextLink>
                  </Button>
                </HStack>
              </HStack>

              {household.pets.length === 0 ? (
                <Box borderWidth="1px" borderStyle="dashed" rounded="xl" p="8" textAlign="center">
                  <Text color="fg.muted">No pets yet in this household.</Text>
                  <Button asChild colorPalette="brand" size="sm" mt="4">
                    <NextLink href={`/dashboard/pets/new?householdId=${household.id}`}>
                      Register your first pet
                    </NextLink>
                  </Button>
                </Box>
              ) : (
                <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap="5">
                  {household.pets.map((pet) => (
                    <PetCard key={pet.id} pet={pet} />
                  ))}
                </SimpleGrid>
              )}
            </Stack>
          ))}

          {households.length === 0 && (
            <Box borderWidth="1px" borderStyle="dashed" rounded="xl" p="10" textAlign="center">
              <Badge colorPalette="brand" mb="3">
                No household yet
              </Badge>
              <Text color="fg.muted">
                Something went wrong setting up your household. Please contact support.
              </Text>
            </Box>
          )}
        </Stack>
      </Container>
    </>
  );
}
