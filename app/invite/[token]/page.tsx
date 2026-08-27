import { AcceptInviteButton } from "@/components/AcceptInviteButton";
import { AppNavbar } from "@/components/AppNavbar";
import { prisma } from "@/lib/prisma";
import { Box, Container, Heading, Stack, Text } from "@chakra-ui/react";

export const metadata = { title: "Accept invite" };

export default async function AcceptInvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const invite = await prisma.invite.findUnique({
    where: { token },
    include: { household: true, invitedBy: true },
  });

  return (
    <>
      <AppNavbar />
      <Container maxW="md" py={{ base: 12, md: 20 }}>
        <Stack gap="6">
          <Heading size="xl">You&apos;re invited</Heading>
          <Box
            borderWidth="1px"
            rounded="xl"
            p="6"
            bg={{ base: "white", _dark: "gray.950" }}
          >
            {!invite ||
            invite.status !== "PENDING" ||
            invite.expiresAt < new Date() ? (
              <Text color="fg.muted">
                This invite link is invalid, has expired, or has already been
                used.
              </Text>
            ) : (
              <Stack gap="4">
                <Text>
                  <strong>
                    {invite.invitedBy.name || invite.invitedBy.email}
                  </strong>{" "}
                  invited you ({invite.email}) to help track quality of life for
                  pets in the <strong>{invite.household.name}</strong>{" "}
                  household.
                </Text>
                <AcceptInviteButton token={token} />
              </Stack>
            )}
          </Box>
        </Stack>
      </Container>
    </>
  );
}
