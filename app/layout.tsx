import type { Metadata } from "next";
import { Provider } from "@/components/ui/provider";

export const metadata: Metadata = {
  title: {
    default: "HHHHHHMM — Pet Quality of Life Tracker",
    template: "%s · HHHHHHMM",
  },
  description:
    "Track your pet's quality of life over time with the HHHHHMM scale, and share the picture with everyone in your household.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
