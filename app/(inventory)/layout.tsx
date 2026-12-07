import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";
export const metadata: Metadata = {
  title: "Web Dev 2 Final Project",
  description: "Created by Ben Gataric, <Name>, <Name>",
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <Header />
      <body className="min-h-full flex flex-col bg-white">{children}</body>
      <Footer />
    </html>
  );
}
