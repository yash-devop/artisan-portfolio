import { cn } from "@/lib/utils";

export function ArtisanLogo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block shrink-0 rounded-sm border border-neutral-300 bg-linear-to-tr from-white to-indigo-500",
        className,
      )}
    />
  );
}
