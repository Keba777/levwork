import { useAccount, useDisconnect, useEnsName, useEnsAvatar } from 'wagmi'

export function AccountInfo() {
  const { address } = useAccount()
  const { disconnect } = useDisconnect()
  const { data: ensName } = useEnsName({ address })
  const { data: ensAvatar } = useEnsAvatar({ name: ensName! })

  return (
    <div className="text-center space-y-3">
      {ensAvatar && <img src={ensAvatar} alt="ENS" className="w-12 h-12 rounded-full mx-auto" />}
      <div className="text-sm">
        {ensName ? `${ensName} (${address})` : address}
      </div>
      <button className="underline text-red-500" onClick={() => disconnect()}>
        Disconnect
      </button>
    </div>
  )
}
