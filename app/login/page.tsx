import { AppNavbar } from "@/components/AppNavbar";
import { LoginForm } from "@/components/LoginForm";
import { auth } from "@/lib/auth";
import { Box, Container, Heading, Stack } from "@chakra-ui/react";
import { redirect } from "next/navigation";

export const metadata = { title: "Log in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const session = await auth();
  if (session?.user) redirect("/dashboard");

  const { callbackUrl } = await searchParams;

  return (
    <>
      <AppNavbar />
      <Container maxW="md" py={{ base: 12, md: 20 }}>
        <Stack gap="6">
          <Heading size="xl">Welcome back</Heading>
          <Box
            borderWidth="1px"
            rounded="xl"
            p="6"
            bg={{ base: "white", _dark: "gray.950" }}
          >
            <LoginForm callbackUrl={callbackUrl || "/dashboard"} />
          </Box>
        </Stack>
      </Container>
    </>
  );
}
