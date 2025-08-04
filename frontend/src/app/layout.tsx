import type { Metadata } from "next";
import { Inter } from "next/font/google";
// import { Toaster } from "sonner";
import "./globals.css";
import ContextProvider from "./ClientLayout";
import { headers } from "next/headers";
import NavBar from "@/components/layout/NavBar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LevWork",
  description: "A Decentralized Freelance Platform",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersObj = headers();
  const cookies = (await headersObj).get("cookie") || "";
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {/* <ContextProvider cookies={cookies}> */}
          <NavBar/>
          <main className="px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20 2xl:px-32">
            {children}
          </main>
        {/* </ContextProvider> */}
      </body>
    </html>
  );
}
