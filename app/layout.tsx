import type { Metadata } from "next";
import AuthProvider from "@/components/AuthProvider";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: "Web Dev 2 Final Project",
  description: "Created by Ben Gataric, <Name>, <Name>",
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col bg-[#ede4d8]">
        <AuthProvider>
          <Header />
          {children}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
