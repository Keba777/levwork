"use client";

import { modal } from "@/app/ClientLayout";
import { useAccount } from "wagmi";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const { isConnected } = useAccount();
  const router = useRouter();

  useEffect(() => {
    if (isConnected) {
      router.push("/dashboard"); // or wherever
    }
  }, [isConnected]);

  return (
    <main className="min-h-screen flex items-center justify-center flex-col gap-6">
      <h1 className="text-3xl font-bold">Login to LevWork</h1>
      <p className="text-gray-500">Connect your wallet to get started</p>

      <Button
        onClick={() => modal.open()}
        size={"lg"}
        className="text-[16px] py-6 rounded-xl"
      >
        Connect Wallet
      </Button>
    </main>
  );
}
