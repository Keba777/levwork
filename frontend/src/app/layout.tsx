import type { Metadata } from "next";
import { Inter } from "next/font/google";
// import { Toaster } from "sonner";
import "./globals.css";
import ContextProvider from "./ClientLayout";
import { headers } from 'next/headers'


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LevWork | Web3 Freelancing Platform",
  description:
    "LevWork is a Web3-powered decentralized freelancing platform that enables clients to post jobs, freelancers to apply for them, and admins to manage the ecosystem. This platform leverages blockchain for secure wallet-based authentication and smart contracts for transparent job agreements.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersObj = headers()
  const cookies = (await headersObj).get('cookie') || ''
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <ContextProvider cookies={cookies}>
          <main className="px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20 2xl:px-32 py-8">
            {children}
          </main>
        </ContextProvider>
      </body>
    </html>
  );
}
