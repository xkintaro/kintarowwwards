"use client";

import { CustomCursor } from "@/components/layout/custom-cursor";
import { MotionProvider } from "@/providers/motion-provider";

/** Cursor for pages rendered outside the [lang] layout. */
export default function StandaloneCursor() {
  return (
    <MotionProvider>
      <CustomCursor />
    </MotionProvider>
  );
}
