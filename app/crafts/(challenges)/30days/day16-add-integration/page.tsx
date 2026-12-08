"use client";

import { INTEGRATIONS_DATA } from "@/common/constants";
import { ArtisanLogo } from "@/components/icons/artisan-logo";
import { BlockWrapper } from "@/components/layouts/block-wrapper";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  IconArrowsExchange,
  IconChevronRight,
  IconCircleCheckFilled,
  IconPlugConnected,
} from "@tabler/icons-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const MODE_DETAILS = {
  api: {
    description:
      "Connect with an API key to sync customers, subscriptions, and billing events into your workspace.",
    points: ["Customer data", "Billing events", "Webhooks"],
  },
  mcp: {
    description:
      "Connect over MCP to give every agent in your workspace access to the tools and resources this service exposes.",
    points: ["Agent tools", "Shared resources", "Live sync"],
  },
} as const;

const MODE_BADGE_CLASSES =
  "shrink-0 rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[9px] leading-none uppercase tracking-wider text-neutral-500";

export default function Day16AddIntegration() {
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [connected, setConnected] = useState<string[]>([]);

  const selected =
    INTEGRATIONS_DATA.find((item) => item.name === selectedName) ?? null;
  const isConnected = selected ? connected.includes(selected.name) : false;

  const handleSelect = (name: string) => {
    setSelectedName(name);
  };

  const handleToggleConnection = () => {
    if (!selected) return;
    setConnected((prev) =>
      prev.includes(selected.name)
        ? prev.filter((name) => name !== selected.name)
        : [...prev, selected.name],
    );
  };

  return (
    <div className="flex h-full w-full items-center justify-center p-4 md:p-6">
      <BlockWrapper className="h-[600px] max-h-[calc(100dvh-2rem)] w-full max-w-4xl overflow-hidden md:h-[600px]">
        <aside className="flex min-h-0 w-full flex-1 flex-col border-b border-white/5 md:h-full md:w-[300px] md:flex-none md:border-r md:border-b-0">
          <div className="flex items-baseline justify-between gap-2 px-5 pt-5 pb-3">
            <p className="font-mono text-[10px] tracking-[0.08em] text-white uppercase">
              Available
            </p>
            <p className="text-xs text-neutral-500">
              {INTEGRATIONS_DATA.length} integrations
            </p>
          </div>

          <ul className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-2 pb-3">
            {INTEGRATIONS_DATA.map((item) => {
              const Icon = item.icon;
              const isSelected = item.name === selectedName;
              const isItemConnected = connected.includes(item.name);

              return (
                <li key={item.name}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.name)}
                    className={cn(
                      "group flex w-full items-center gap-3 rounded-lg border border-transparent px-2.5 py-2 text-left transition-colors",
                      "hover:bg-muted/60",
                      isSelected && "border-white/10 bg-white/[0.06]",
                    )}
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-black/10 bg-neutral-100 p-1">
                      <Icon className="size-full" />
                    </span>

                    <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-neutral-200">
                      {item.name}
                    </span>

                    <span className={MODE_BADGE_CLASSES}>{item.mode}</span>

                    {isItemConnected && (
                      <IconCircleCheckFilled
                        size={13}
                        className="shrink-0 text-emerald-400"
                      />
                    )}

                    <IconChevronRight
                      size={14}
                      className={cn(
                        "shrink-0 text-neutral-700 transition-colors",
                        isSelected && "text-neutral-400",
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <section className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            {selected ? (
              <motion.div
                key="details"
                initial={{ opacity: 0, y: 3, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -3, filter: "blur(6px)" }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="flex min-h-0 flex-1 flex-col overflow-hidden"
              >
                <div className="min-h-0 flex-1 overflow-y-auto">
                  <div className="hidden h-[250px] w-full shrink-0 items-center justify-center gap-4 border-b border-white/5 md:flex">
                    <ArtisanLogo className="size-12 rounded-lg" />

                    <IconArrowsExchange
                      size={20}
                      stroke={1.5}
                      className="text-neutral-600"
                    />

                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={selected.name}
                        initial={{ opacity: 0, y: 3, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -3, filter: "blur(4px)" }}
                        transition={{ duration: 0.1, ease: "easeOut" }}
                        className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-neutral-100 p-2"
                      >
                        <selected.icon className="size-full" />
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  <header className="flex items-start gap-3 p-5 md:p-6">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-neutral-100 p-2">
                      <selected.icon className="size-full" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-medium tracking-tight text-neutral-100">
                          {selected.name}
                        </h2>
                        <span
                          className={cn(MODE_BADGE_CLASSES, "px-2 text-[10px]")}
                        >
                          {selected.mode}
                        </span>
                      </div>

                      <p
                        className={cn(
                          "mt-1 font-mono text-[10px] tracking-[0.18em] uppercase",
                          isConnected ? "text-emerald-400" : "text-neutral-500",
                        )}
                      >
                        {isConnected ? "Connected" : "Available"}
                      </p>
                    </div>
                  </header>

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={selected.name}
                      initial={{ opacity: 0, y: 3, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -3, filter: "blur(4px)" }}
                      transition={{ duration: 0.17, ease: "easeOut" }}
                      className="space-y-4 p-5 md:p-6"
                    >
                      <p className="max-w-md text-sm leading-relaxed text-neutral-400">
                        {MODE_DETAILS[selected.mode].description}
                      </p>

                      <div className="space-y-2">
                        <p className="font-mono text-[10px] tracking-[0.18em] text-neutral-600 uppercase">
                          Includes
                        </p>
                        <ul className="flex flex-wrap gap-1.5">
                          {MODE_DETAILS[selected.mode].points.map((point) => (
                            <li
                              key={point}
                              className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[11px] text-neutral-400"
                            >
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="flex shrink-0 justify-end p-4 md:px-6">
                  <Button
                    type="button"
                    size={"sm"}
                    onClick={handleToggleConnection}
                    variant={isConnected ? "destructive" : "default"}
                    className={cn(
                      "shrink-0 gap-2 rounded-lg px-3 text-sm font-medium transition-colors duration-200 ease-out",
                      !isConnected &&
                        "bg-neutral-100 text-neutral-900 hover:bg-white",
                    )}
                  >
                    <span className="grid place-items-center">
                      <span
                        aria-hidden={isConnected}
                        className={cn(
                          "col-start-1 row-start-1 whitespace-nowrap transition-all duration-200 ease-out",
                          isConnected
                            ? "translate-y-1 opacity-0"
                            : "translate-y-0 opacity-100",
                        )}
                      >
                        Add integration
                      </span>
                      <span
                        aria-hidden={!isConnected}
                        className={cn(
                          "col-start-1 row-start-1 whitespace-nowrap transition-all duration-200 ease-out",
                          isConnected
                            ? "translate-y-0 opacity-100"
                            : "-translate-y-1 opacity-0",
                        )}
                      >
                        Disconnect
                      </span>
                    </span>
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 3, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -3, filter: "blur(4px)" }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center"
              >
                <span className="flex size-10 items-center justify-center rounded-xl border border-dashed border-white/15 text-neutral-500">
                  <IconPlugConnected size={18} stroke={1.5} />
                </span>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-neutral-300">
                    No integration selected
                  </p>
                  <p className="max-w-64 text-xs leading-relaxed text-neutral-500">
                    Pick a service from the list to view its connection details.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </BlockWrapper>
    </div>
  );
}
