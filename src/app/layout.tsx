import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingCta } from "@/components/layout/FloatingCta";
import { OrganizationSchema } from "@/components/seo/OrganizationSchema";
import { AppointmentProvider } from "@/components/providers/AppointmentProvider";
import { clinicConfig } from "../../clinic.config";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: `${clinicConfig.name} — Стоматология в ${clinicConfig.seoCity}`,
    template: `%s | ${clinicConfig.name}`,
  },
  description: clinicConfig.defaultMetaDescription,
  openGraph: {
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${manrope.variable} font-sans antialiased`}>
        <OrganizationSchema />
        <AppointmentProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingCta />
        </AppointmentProvider>
      </body>
    </html>
  );
}
