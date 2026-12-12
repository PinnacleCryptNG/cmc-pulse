"use client";

import { useMemo, useState } from "react";
import { useAomiRuntime } from "@aomi-labs/react";
import { AomiFrame } from "@aomi-labs/widget/frame";
import "@aomi-labs/widget/styles.css";
import {
  AomiWalletKitProvider,
  HeaderControls,
  ShellTransportProvider,
  SvmWalletBindingGate,
  createWidgetX402Client,
  useAomiWalletKit,
} from "@aomi-labs/widget/host-composition";
import type { Chain } from "viem";
import { base, mainnet } from "viem/chains";
import { readAomiConfig } from "@/lib/aomi";

const aomiConfig = readAomiConfig();

const EVM_CHAINS: [Chain, ...Chain[]] = [base, mainnet];

const WALLETS = {
  evm: {
    chains: EVM_CHAINS,
    appName: "UnderScope",
    wallets: ["metamask", "rabby", "coinbase", "baseAccount"] as const,
  },
  solana: false as const,
};

const ACCOUNT = {
  mode: "aomi-backend" as const,
  baseUrl: aomiConfig.baseUrl,
  widgetAuth: { mode: "wallet" as const },
};

const EXECUTION = {
  aa: "off" as const,
  sponsorship: { mode: "disabled" as const },
};

const CONTROL_BAR = {
  hideApiKey: true,
  hideWallet: true,
  hideNetwork: true,
};

const STARTERS = [
  {
    id: "gas",
    label: "Base gas and status",
    detail: "Live",
    prompt: "What is the current gas price and network status on Base (chain id 8453)? Reply with the live figures only.",
  },
  {
    id: "swap",
    label: "Simulate 10 USDC swap",
    detail: "No broadcast",
    prompt:
      "Simulate swapping 10 USDC for ETH on Base. Do not broadcast or submit the transaction. Show the route, the expected output, and whether the simulation succeeds.",
  },
  {
    id: "contract",
    label: "Inspect USDC on Base",
    detail: "Contract",
    prompt:
      "Inspect the USDC contract on Base at 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913. Say what the contract is and whether it behaves as a standard ERC-20.",
  },
  {
    id: "balances",
    label: "Check Base balances",
    detail: "Wallet",
    prompt:
      "Check token balances on Base. If no wallet is connected, say exactly what you can still answer and what requires a signature.",
  },
  {
    id: "transfer",
    label: "Simulate a 10 USDC transfer",
    detail: "No broadcast",
    prompt:
      "Simulate transferring 10 USDC on Base to 0x000000000000000000000000000000000000dEaD. Do not broadcast. Show the call and the simulation result.",
  },
] as const;

function noop() {}

export default function AomiDesk() {
  return (
    <AomiWalletKitProvider
      agent={aomiConfig.agent}
      auth={false}
      wallets={WALLETS}
      execution={EXECUTION}
      account={ACCOUNT}
    >
      <AomiDeskFrame />
    </AomiWalletKitProvider>
  );
}

function AomiDeskFrame() {
  const walletKit = useAomiWalletKit();
  const paymentClient = useMemo(
    () =>
      createWidgetX402Client({
        identity: walletKit.identity,
        signTypedData: walletKit.signTypedData,
        switchChain: walletKit.switchChain,
      }),
    [walletKit.identity, walletKit.signTypedData, walletKit.switchChain],
  );
  const clientOptions = useMemo(
    () => ({
      ...(paymentClient ? { x402: paymentClient } : {}),
      ...(aomiConfig.apiKey ? { apiKey: aomiConfig.apiKey } : {}),
      getAccountBearer: walletKit.getAccountBearer,
    }),
    [paymentClient, walletKit.getAccountBearer],
  );

  return (
    <ShellTransportProvider baseUrl={aomiConfig.baseUrl} getBearer={walletKit.getAccountBearer}>
      <AomiFrame.Root
        backendUrl={aomiConfig.baseUrl}
        agent={aomiConfig.agent}
        agentTarget={{ agent: aomiConfig.agent }}
        clientOptions={clientOptions}
        accountSessionAvailable={Boolean(walletKit.accountUser)}
        persistThread={Boolean(walletKit.accountUser)}
        threadPersistenceScope={walletKit.accountUser?.id ?? null}
        width="100%"
        height="100%"
        className="ask-aomi dark h-full rounded-none shadow-none"
        style={{ borderRadius: 0, boxShadow: "none" }}
        walletPosition="footer"
        walletConnectLabel="Connect wallet"
        walletFamilies={["evm"]}
        showSidebar
        defaultSidebarOpen={false}
      >
        <SvmWalletBindingGate />
        <AomiFrame.Header showSidebarTrigger>
          <HeaderControls
            onOpenSettings={noop}
            onOpenPackages={noop}
            showSettings={false}
            showLibrary={false}
            showTheme={false}
            showActivity={false}
            showNetwork
          />
        </AomiFrame.Header>
        <AomiStarters />
        <AomiFrame.Composer
          withControl
          welcomeTitle="Check Base before you sign."
          controlBarProps={CONTROL_BAR}
          className="min-h-0"
        />
      </AomiFrame.Root>
    </ShellTransportProvider>
  );
}

function AomiStarters() {
  const { sendMessage, isRunning, events } = useAomiRuntime();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const started = pending || isRunning || events.length > 0;

  if (started && !error) return null;

  async function send(prompt: string) {
    if (pending || isRunning) return;
    setError(null);
    setPending(true);
    try {
      await sendMessage(prompt);
    } catch (caught) {
      setPending(false);
      setError(caught instanceof Error ? caught.message : "Aomi could not send that message.");
    }
  }

  return (
    <div className="shrink-0 border-b border-border">
      <ul className="divide-y divide-border">
        {STARTERS.map((starter) => (
          <li key={starter.id}>
            <button
              type="button"
              data-aomi-starter={starter.id}
              disabled={pending || isRunning}
              onClick={() => void send(starter.prompt)}
              className="flex w-full min-w-0 items-baseline justify-between gap-3 bg-transparent px-3 py-2 text-left transition-colors hover:bg-white/5 disabled:opacity-50"
            >
              <span className="min-w-0 text-[13px] text-foreground">{starter.label}</span>
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                {starter.detail}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {error ? (
        <p role="alert" className="px-3 py-2 text-[12px] leading-5 text-down">
          {error}
        </p>
      ) : null}
    </div>
  );
}
