import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsletterModal from "@/components/NewsletterModal";

export const metadata: Metadata = {
  title: "Shiv Interiors",
  description:
    "Furniture, lighting, decor, product collaborations and interior projects.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main id="app" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <NewsletterModal />
      </body>
    </html>
  );
}
