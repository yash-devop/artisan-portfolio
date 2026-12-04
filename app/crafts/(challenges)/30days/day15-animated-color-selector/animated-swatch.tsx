"use client";

import { Button } from "@/components/ui/button";
import { arc, motion } from "motion/react";
import React, { useState } from "react";

export const AnimatedSwatch = ({ swatches }: { swatches: string[] }) => {
  const [selected, setSelected] = useState<string | null>(swatches[0] ?? null);

  return (
    <div className="flex items-center gap-2">
      {swatches.map((swatchColor, idx) => (
        <Button
          key={`${swatchColor}-${idx}`}
          type="button"
          onClick={() => setSelected(swatchColor)}
          className="size-10 rounded-full bg-secondary-foreground hover:bg-secondary-foreground relative flex items-center justify-center"
        >
          <span
            className="size-[calc(var(--spacing)*10/2)] rounded-full shrink-0"
            style={{ backgroundColor: swatchColor }}
          />

          {selected === swatchColor && (
            <motion.div
              layoutId="swatch-ring"
              initial={false}
              transition={{
                path: arc({
                  strength: 0.33,
                  peak: 0.88,
                }),
              }}
              className="absolute -inset-1.5 rounded-full border-2 pointer-events-none"
              style={{ borderColor: swatchColor }}
            />
          )}
        </Button>
      ))}
    </div>
  );
};
export const Swatch = ({
  swatchColor,
  selected,
  defaultActive,
  setSelected,
}: {
  swatchColor: string;
  defaultActive: boolean;
  selected: string | null;
  setSelected: React.Dispatch<React.SetStateAction<string | null>>;
}) => {
  return (
    <Button
      className={
        "size-14 bg-secondary-foreground rounded-full hover:bg-secondary-foreground relative flex items-center justify-center"
      }
      onClick={() => {
        setSelected(swatchColor);
      }}
    >
      <Button
        className="size-7 rounded-full bg-secondary pointer-events-none"
        style={{
          background: swatchColor,
        }}
      />
      {selected === swatchColor || defaultActive ? (
        <motion.div
          layoutId="ring"
          layout="position"
          initial={false}
          transition={{
            path: arc({
              strength: 0.3,
              direction: "cw",
            }),
          }}
          className="size-[calc(100%+12px)] rounded-full pointer-events-none border-2 absolute top-1/2 -translate-y-1/2"
          style={{
            borderColor: swatchColor,
          }}
        ></motion.div>
      ) : null}
    </Button>
  );
};
