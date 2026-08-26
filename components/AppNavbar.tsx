import NextLink from "next/link";
import { Box, Button, Container, Flex, HStack, Heading, Link } from "@chakra-ui/react";
import { auth } from "@/lib/auth";
import { signOutAction } from "@/app/actions/session";
import { ColorModeButton } from "@/components/ui/color-mode";

export async function AppNavbar() {
  const session = await auth();

  return (
    <Box borderBottomWidth="1px" bg={{ base: "white", _dark: "gray.950" }}>
      <Container maxW="6xl" py="3">
        <Flex align="center" justify="space-between">
          <Link asChild fontWeight="bold" _hover={{ textDecoration: "none" }}>
            <NextLink href="/">
              <Heading size="md" color="brand.fg">
                🐾 HHHHHHMM
              </Heading>
            </NextLink>
          </Link>

          <HStack gap="3">
            <ColorModeButton />
            {session?.user ? (
              <>
                <Button asChild variant="ghost" size="sm">
                  <NextLink href="/dashboard">Dashboard</NextLink>
                </Button>
                <form action={signOutAction}>
                  <Button type="submit" variant="outline" size="sm">
                    Sign out
                  </Button>
                </form>
              </>
            ) : (
              <>
                <Button asChild variant="ghost" size="sm">
                  <NextLink href="/login">Log in</NextLink>
                </Button>
                <Button asChild colorPalette="brand" size="sm">
                  <NextLink href="/register">Get started</NextLink>
                </Button>
              </>
            )}
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
}
