import { revokeInviteAction } from "@/app/actions/invites";
import { AppNavbar } from "@/components/AppNavbar";
import { InviteForm } from "@/components/InviteForm";
import { auth } from "@/lib/auth";
import { getHouseholdForUser } from "@/lib/data";
import {
  Badge,
  Box,
  Button,
  Container,
  Heading,
  HStack,
  Stack,
  Text,
} from "@chakra-ui/react";
import { notFound } from "next/navigation";

export const metadata = { title: "Household" };

export default async function HouseholdPage({
  params,
}: {
  params: Promise<{ householdId: string }>;
}) {
  const { householdId } = await params;
  const session = await auth();
  const household = await getHouseholdForUser(householdId, session!.user.id);
  if (!household) notFound();

  const myMembership = household.memberships.find(
    (m) => m.userId === session!.user.id,
  );
  const isOwner = myMembership?.role === "OWNER";

  return (
    <>
      <AppNavbar />
      <Container maxW="2xl" py="10">
        <Stack gap="8">
          <Stack gap="1">
            <Heading size="xl">{household.name}</Heading>
            <Text color="fg.muted">
              {household.pets.length} pet
              {household.pets.length === 1 ? "" : "s"} ·{" "}
              {household.memberships.length} member
              {household.memberships.length === 1 ? "" : "s"}
            </Text>
          </Stack>

          <Stack gap="3">
            <Heading size="md">Members</Heading>
            <Box borderWidth="1px" rounded="xl" overflow="hidden">
              {household.memberships.map((m) => (
                <HStack
                  key={m.id}
                  justify="space-between"
                  p="4"
                  borderBottomWidth="1px"
                  _last={{ borderBottomWidth: 0 }}
                >
                  <Box>
                    <Text fontWeight="medium">
                      {m.user.name || m.user.email}
                    </Text>
                    <Text fontSize="sm" color="fg.muted">
                      {m.user.email}
                    </Text>
                  </Box>
                  <Badge colorPalette={m.role === "OWNER" ? "brand" : "gray"}>
                    {m.role}
                  </Badge>
                </HStack>
              ))}
            </Box>
          </Stack>

          {isOwner && (
            <Stack gap="3">
              <Heading size="md">Invite a caregiver</Heading>
              <Box
                borderWidth="1px"
                rounded="xl"
                p="5"
                bg={{ base: "white", _dark: "gray.950" }}
              >
                <InviteForm householdId={household.id} />
              </Box>

              {household.invites.length > 0 && (
                <Box borderWidth="1px" rounded="xl" overflow="hidden">
                  {household.invites.map((invite) => (
                    <HStack
                      key={invite.id}
                      justify="space-between"
                      p="4"
                      borderBottomWidth="1px"
                      _last={{ borderBottomWidth: 0 }}
                    >
                      <Box>
                        <Text fontWeight="medium">{invite.email}</Text>
                        <Text fontSize="sm" color="fg.muted">
                          Pending · expires{" "}
                          {invite.expiresAt.toLocaleDateString()}
                        </Text>
                      </Box>
                      <form
                        action={revokeInviteAction.bind(
                          null,
                          invite.id,
                          household.id,
                        )}
                      >
                        <Button
                          type="submit"
                          size="sm"
                          variant="ghost"
                          colorPalette="red"
                        >
                          Revoke
                        </Button>
                      </form>
                    </HStack>
                  ))}
                </Box>
              )}
            </Stack>
          )}
        </Stack>
      </Container>
    </>
  );
}
