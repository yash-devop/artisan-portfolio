import { BlockWrapper } from "@/components/layouts/block-wrapper";
import { craftMetadata } from "@/lib/crafts-seo";
import type { Metadata } from "next";
import { AnimatedSwatch } from "./animated-swatch";
export const metadata: Metadata = craftMetadata(
  "/crafts/30days/day15-animated-color-selector",
);

const SWATCHES: string[] = [
  "#F87171", // Red
  "#FB923C", // Orange
  "#FACC15", // Yellow
  "#4ADE80", // Green
  "#38BDF8", // Blue
  "#A78BFA", // Purple
];
export default function Day15AnimatedColorSelector() {
  return (
    <BlockWrapper className="flex items-center justify-center gap-x-4 w-full h-full">
      <div className="max-w-xl w-full h-full flex items-center justify-center gap-x-4">
        <AnimatedSwatch swatches={SWATCHES} />
      </div>
    </BlockWrapper>
  );
}
