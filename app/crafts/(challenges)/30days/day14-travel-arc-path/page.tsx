import type { Metadata } from "next";
import { BlockWrapper } from "@/components/layouts/block-wrapper";
import { craftMetadata } from "@/lib/crafts-seo";

export const metadata: Metadata = craftMetadata(
  "/crafts/30days/day14-travel-arc-path",
);

export default function Day14TravelArcPath() {
  return (
    <BlockWrapper className="items-center justify-center p-3 md:p-6">
      <video
        src="/day14.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="h-auto max-h-full w-[800px] max-w-full rounded-sm object-cover"
      />
    </BlockWrapper>
  );
}
