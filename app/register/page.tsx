import { AppNavbar } from "@/components/AppNavbar";
import { RegisterForm } from "@/components/RegisterForm";
import { auth } from "@/lib/auth";
import { Box, Container, Heading, Stack } from "@chakra-ui/react";
import { redirect } from "next/navigation";

export const metadata = { title: "Create your account" };

export default async function RegisterPage() {
  const session = await auth();
  if (session?.user) redirect("/dashboard");

  return (
    <>
      <AppNavbar />
      <Container maxW="md" py={{ base: 12, md: 20 }}>
        <Stack gap="6">
          <Heading size="xl">Create your account</Heading>
          <Box
            borderWidth="1px"
            rounded="xl"
            p="6"
            bg={{ base: "white", _dark: "gray.950" }}
          >
            <RegisterForm />
          </Box>
        </Stack>
      </Container>
    </>
  );
}
