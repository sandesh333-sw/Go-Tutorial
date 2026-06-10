import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: {
    default: "GoQuest — Learn Go, Gamified",
    template: "%s · GoQuest",
  },
  description:
    "A gamified, interactive platform to learn the Go programming language from beginner to advanced. Earn XP, keep streaks, unlock achievements.",
  keywords: [
    "Go",
    "Golang",
    "learn Go",
    "programming",
    "interactive",
    "gamified",
    "tutorial",
  ],
  authors: [{ name: "GoQuest" }],
  openGraph: {
    title: "GoQuest — Learn Go, Gamified",
    description:
      "Master Go through interactive lessons, quizzes, coding challenges, XP, streaks, and achievements.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0f1a" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
