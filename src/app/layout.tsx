import Provider from "@/components/shared/provider/provider";
import type {Metadata} from "next";
import {NextIntlClientProvider} from "next-intl";
import {getLocale, getMessages} from "next-intl/server";
import {Geist, Geist_Mono} from "next/font/google";
import {Suspense} from "react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hinthar Admin Login",
    description: "Login and manage properties and handle billion of transaction",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const languages = await getMessages();
  const locale = await getLocale();

  return (
    <Suspense fallback="loading...">
      <html lang={locale}>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <NextIntlClientProvider messages={languages}>
            <Provider>{children}</Provider>
          </NextIntlClientProvider>
        </body>
      </html>
    </Suspense>
  );
}
