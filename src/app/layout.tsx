
import type { Metadata } from "next";
import "./globals.css";

import ThemeProvider from "@/components/providers/ThemeProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: {
    default: "sammyfitness | Personal Training & Fitness Coaching",
    template: "%s | sammyfitness",
  },
  description:
    "Transform your fitness journey with personalized training, expert coaching and customized fitness programs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <Header />

          <main className="min-h-screen pt-[82px]">
            {children}
          </main>

          <Footer />

          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: "#222222",
                color: "#ffffff",
                border: "1px solid #383838",
                borderRadius: "12px",
                padding: "14px 18px",
                fontSize: "13px",
              },
              success: {
                iconTheme: {
                  primary: "#C25A37",
                  secondary: "#ffffff",
                },
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
