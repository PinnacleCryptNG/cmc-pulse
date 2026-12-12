"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const AomiDesk = dynamic(() => import("@/components/aomi-desk"), {
  ssr: false,
  loading: () => (
    <p className="flex h-full items-center justify-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
      Opening Aomi
    </p>
  ),
});

const AskAomiContext = createContext<(() => void) | null>(null);

function useAskAomi() {
  const open = useContext(AskAomiContext);
  if (!open) {
    throw new Error("Ask Aomi must be used inside AskAomiProvider.");
  }
  return open;
}

export function AskAomiProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <AskAomiContext.Provider value={() => setOpen(true)}>
      {children}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          className="w-full max-w-full gap-0 overflow-hidden p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-[40rem]"
        >
          <div className="flex h-full min-h-0 min-w-0 flex-col">
            <SheetHeader className="shrink-0 gap-1 border-b border-border px-4 py-3 pr-12">
              <div className="flex items-baseline justify-between gap-3">
                <SheetTitle className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
                  Ask Aomi
                </SheetTitle>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-up">Base</p>
              </div>
              <SheetDescription className="max-w-md text-[12px] leading-5">
                Guest mode on Base. Check live state, simulate a swap, or read balances. A wallet connects in the Aomi sidebar only when a transaction needs a signature.
              </SheetDescription>
            </SheetHeader>
            <div className="min-h-0 min-w-0 flex-1">
              {open ? <AomiDesk /> : null}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </AskAomiContext.Provider>
  );
}

export function AskAomiButton({ variant = "header" }: { variant?: "header" | "hero" }) {
  const open = useAskAomi();
  const hero = variant === "hero";

  return (
    <button
      type="button"
      onClick={open}
      className={cn(
        "inline-flex items-center gap-1.5 border font-mono font-medium uppercase tracking-[0.14em] text-foreground transition-colors hover:border-foreground/40",
        hero
          ? "h-12 border-border px-5 text-[10px] hover:bg-transparent"
          : "h-7 border-border bg-surface px-2 text-[10px] hover:bg-muted",
      )}
    >
      <span className="size-1.5 bg-up" aria-hidden />
      Ask Aomi
    </button>
  );
}

export function AskAomiBanner() {
  return (
    <div className="flex flex-col gap-3 border border-border bg-surface px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-up">On-chain</p>
        <p className="mt-1 max-w-xl text-[13px] leading-5 text-foreground">
          Ask Aomi to check Base gas, simulate a 10 USDC swap, or read a balance before anyone signs.
        </p>
      </div>
      <AskAomiButton />
    </div>
  );
}
