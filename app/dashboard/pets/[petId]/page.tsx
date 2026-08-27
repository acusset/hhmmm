import { AppNavbar } from "@/components/AppNavbar";
import { QolEntryForm } from "@/components/QolEntryForm";
import { QolTrendChart, type TrendPoint } from "@/components/QolTrendChart";
import { auth } from "@/lib/auth";
import { getPetForUser } from "@/lib/data";
import { QOL_TOTAL_MAX, qolStatus, qolTotal } from "@/lib/qol";
import {
  Badge,
  Box,
  Container,
  Heading,
  HStack,
  SimpleGrid,
  Stack,
  Table,
  Text,
} from "@chakra-ui/react";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ petId: string }>;
}) {
  const { petId } = await params;
  const session = await auth();
  if (!session?.user) return {};
  const pet = await getPetForUser(petId, session.user.id);
  return { title: pet?.name ?? "Pet" };
}

export default async function PetPage({
  params,
}: {
  params: Promise<{ petId: string }>;
}) {
  const { petId } = await params;
  const session = await auth();
  const pet = await getPetForUser(petId, session!.user.id);
  if (!pet) notFound();

  const chronological = [...pet.qolEntries].sort(
    (a, b) => a.entryDate.getTime() - b.entryDate.getTime(),
  );
  const trendData: TrendPoint[] = chronological.map((e) => ({
    date: e.entryDate.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    }),
    total: qolTotal(e),
  }));

  const latest = pet.qolEntries[0];
  const latestTotal = latest ? qolTotal(latest) : null;
  const latestStatus = latestTotal !== null ? qolStatus(latestTotal) : null;

  return (
    <>
      <AppNavbar />
      <Container maxW="6xl" py="10">
        <Stack gap="8">
          <Stack gap="1">
            <HStack gap="3">
              <Heading size="xl">{pet.name}</Heading>
              {latestStatus && (
                <Badge colorPalette={latestStatus.colorPalette} size="lg">
                  {latestStatus.label}
                </Badge>
              )}
            </HStack>
            <Text color="fg.muted">
              {pet.species.charAt(0) + pet.species.slice(1).toLowerCase()}
              {pet.breed ? ` · ${pet.breed}` : ""} ·{" "}
              {pet.household.memberships.length} caregiver
              {pet.household.memberships.length === 1 ? "" : "s"}
            </Text>
          </Stack>

          <SimpleGrid columns={{ base: 1, lg: 2 }} gap="8" alignItems="start">
            <Stack gap="4">
              <Heading size="md">Trend</Heading>
              <Box
                borderWidth="1px"
                rounded="xl"
                p="5"
                bg={{ base: "white", _dark: "gray.950" }}
              >
                {trendData.length > 0 ? (
                  <QolTrendChart data={trendData} />
                ) : (
                  <Text color="fg.muted" py="10" textAlign="center">
                    Log a check-in to start seeing trends.
                  </Text>
                )}
              </Box>

              {pet.qolEntries.length > 0 && (
                <Box borderWidth="1px" rounded="xl" p="0" overflow="hidden">
                  <Table.Root size="sm">
                    <Table.Header>
                      <Table.Row>
                        <Table.ColumnHeader>Date</Table.ColumnHeader>
                        <Table.ColumnHeader>Score</Table.ColumnHeader>
                        <Table.ColumnHeader>Logged by</Table.ColumnHeader>
                        <Table.ColumnHeader>Notes</Table.ColumnHeader>
                      </Table.Row>
                    </Table.Header>
                    <Table.Body>
                      {pet.qolEntries.slice(0, 10).map((entry) => {
                        const total = qolTotal(entry);
                        const status = qolStatus(total);
                        return (
                          <Table.Row key={entry.id}>
                            <Table.Cell whiteSpace="nowrap">
                              {entry.entryDate.toLocaleDateString()}
                            </Table.Cell>
                            <Table.Cell>
                              <Badge colorPalette={status.colorPalette}>
                                {total}/{QOL_TOTAL_MAX}
                              </Badge>
                            </Table.Cell>
                            <Table.Cell>
                              {entry.loggedBy.name || entry.loggedBy.email}
                            </Table.Cell>
                            <Table.Cell
                              maxW="xs"
                              whiteSpace="normal"
                              color="fg.muted"
                            >
                              {entry.notes || "—"}
                            </Table.Cell>
                          </Table.Row>
                        );
                      })}
                    </Table.Body>
                  </Table.Root>
                </Box>
              )}
            </Stack>

            <Stack gap="4">
              <Heading size="md">Log a check-in</Heading>
              <Box
                borderWidth="1px"
                rounded="xl"
                p="6"
                bg={{ base: "white", _dark: "gray.950" }}
              >
                <QolEntryForm petId={pet.id} />
              </Box>
            </Stack>
          </SimpleGrid>
        </Stack>
      </Container>
    </>
  );
}
