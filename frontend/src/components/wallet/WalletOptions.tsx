import { useConnect } from "wagmi";
import { Button } from "@/components/ui/button";

export function WalletOptions() {
  const { connect, connectors, isPending, error } = useConnect();

  return (
    <div className="flex flex-col items-center space-y-4">
      {connectors.map((connector) => (
        <Button
          key={connector.uid}
          onClick={() => connect({ connector })}
          disabled={!connector.ready || isPending}
        >
          {isPending
            ? `Connecting to ${connector.name}…`
            : `Connect ${connector.name}`}
        </Button>
      ))}
      {error && <p className="text-red-500">{error.message}</p>}
    </div>
  );
}
