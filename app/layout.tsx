import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { InstallGate } from "@/components/pwa/install-gate";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "greek"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const el = lang === "el";

  return {
    title: {
      default: el
        ? "StudyAI — Ο προσωπικός σου βοηθός μάθησης με AI"
        : "StudyAI — Your Personal AI Learning Assistant",
      template: "%s · StudyAI",
    },
    description: el
      ? "Το StudyAI δίνει σε κάθε μαθητή προσωπικό δάσκαλο AI, βοηθό εργασιών, δημιουργό κουίζ, σύνοψη μαθημάτων, κάρτες μνήμης και πρόγραμμα μελέτης. Δωρεάν για μαθητές, σχεδιασμένο για σχολεία."
      : "StudyAI gives every student a personal AI tutor, homework helper, quiz generator, summariser, flashcards and study planner. Free for students, built for schools.",
    applicationName: "StudyAI",
    keywords: el
      ? [
          "StudyAI",
          "δάσκαλος AI",
          "εκπαίδευση",
          "σχολείο",
          "ελληνικό πρόγραμμα σπουδών",
          "μελέτη",
        ]
      : [
          "StudyAI",
          "AI tutor",
          "education platform",
          "school",
          "study tools",
          "Greek curriculum",
        ],
    authors: [{ name: "StudyAI" }],
    openGraph: {
      title: el
        ? "StudyAI — Ο προσωπικός σου βοηθός μάθησης με AI"
        : "StudyAI — Your Personal AI Learning Assistant",
      description: el
        ? "Μια σύγχρονη πλατφόρμα μάθησης με AI για σχολεία. Πιο έξυπνη μελέτη, καλύτερα αποτελέσματα, δωρεάν για μαθητές."
        : "A premium AI learning platform for schools. Smarter studying, better results, free for students.",
      type: "website",
      siteName: "StudyAI",
      locale: el ? "el_GR" : "en_GB",
    },
    icons: {
      icon: "/icon.svg",
      apple: "/icon.svg",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f7" },
    { media: "(prefers-color-scheme: dark)", color: "#08080b" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const lang = await getLang();

  return (
    <html lang={lang} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${jakarta.variable} min-h-dvh antialiased`}>
        <LanguageProvider initialLang={lang}>
          <ThemeProvider><InstallGate>{children}</InstallGate></ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
