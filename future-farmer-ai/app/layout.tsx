import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/components/auth-provider";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Future Farmer AI | Smart Agriculture Platform",
  description:
    "Empowering farmers with AI-driven insights, weather forecasts, market prices, and smart farming tools for a sustainable future.",
  keywords: [
    "agriculture",
    "farming",
    "AI",
    "weather",
    "crop prices",
    "smart farming",
    "India",
  ],
  authors: [{ name: "Future Farmer AI" }],
  openGraph: {
    title: "Future Farmer AI",
    description: "Smart Agriculture Platform for Modern Farmers",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <AuthProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
