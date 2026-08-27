import { AppNavbar } from "@/components/AppNavbar";
import { QOL_CATEGORIES } from "@/lib/qol";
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
import NextLink from "next/link";
import { LuActivity, LuHeartPulse, LuUsers } from "react-icons/lu";

const FEATURES = [
  {
    icon: LuHeartPulse,
    title: "The HHHHHMM scale",
    body: "Log Hurt, Hunger, Hydration, Hygiene, Happiness, Mobility, and More good days than bad — the veterinary-developed scale for tracking a pet's quality of life.",
  },
  {
    icon: LuUsers,
    title: "Share with your household",
    body: "Invite family members or co-caregivers so everyone can log check-ins and see the same up-to-date picture.",
  },
  {
    icon: LuActivity,
    title: "See the trend, not just the day",
    body: "A single bad day doesn't tell the whole story. Charts show how each pet is trending over weeks and months.",
  },
];

export default function HomePage() {
  return (
    <>
      <AppNavbar />
      <Box as="main">
        <Container maxW="6xl" py={{ base: 16, md: 24 }}>
          <Stack gap="6" maxW="2xl">
            <Badge colorPalette="brand" alignSelf="start" size="lg">
              For families caring for senior or ill pets
            </Badge>
            <Heading size="4xl" lineHeight="1.1">
              Track your pet&apos;s quality of life, together.
            </Heading>
            <Text fontSize="xl" color="fg.muted">
              HHHHHHMM helps you and everyone in your household log consistent,
              structured check-ins on how your pet is really doing — so
              day-to-day judgment calls become clear, shared trends.
            </Text>
            <HStack gap="4" pt="2">
              <Button asChild size="lg" colorPalette="brand">
                <NextLink href="/register">Create a free account</NextLink>
              </Button>
              <Button asChild size="lg" variant="outline">
                <NextLink href="/login">Log in</NextLink>
              </Button>
            </HStack>
          </Stack>
        </Container>

        <Box
          bg={{ base: "white", _dark: "gray.950" }}
          borderTopWidth="1px"
          borderBottomWidth="1px"
        >
          <Container maxW="6xl" py={{ base: 12, md: 20 }}>
            <SimpleGrid columns={{ base: 1, md: 3 }} gap="10">
              {FEATURES.map((f) => (
                <Stack key={f.title} gap="3">
                  <Icon fontSize="2xl" color="brand.fg">
                    <f.icon />
                  </Icon>
                  <Heading size="md">{f.title}</Heading>
                  <Text color="fg.muted">{f.body}</Text>
                </Stack>
              ))}
            </SimpleGrid>
          </Container>
        </Box>

        <Container maxW="6xl" py={{ base: 12, md: 20 }}>
          <Stack gap="6">
            <Stack gap="2" maxW="2xl">
              <Heading size="2xl">The seven categories</Heading>
              <Text color="fg.muted">
                Each check-in scores these on a 0–10 scale, based on Dr. Alice
                Villalobos&apos; HHHHHMM Quality of Life Scale used by
                veterinarians and hospice caregivers.
              </Text>
            </Stack>
            <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} gap="4">
              {QOL_CATEGORIES.map((c) => (
                <Box
                  key={c.key}
                  borderWidth="1px"
                  rounded="lg"
                  p="4"
                  bg={{ base: "white", _dark: "gray.950" }}
                >
                  <Text fontWeight="semibold">{c.label}</Text>
                  <Text fontSize="sm" color="fg.muted" mt="1">
                    {c.description}
                  </Text>
                </Box>
              ))}
            </SimpleGrid>
          </Stack>
        </Container>
      </Box>
    </>
  );
}
