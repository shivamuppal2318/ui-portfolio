"use client";

import { CustomCursor } from "@/components/CustomCursor";
import { ParticleEffect } from "@/components/ParticleEffect";
import { ReactNode } from "react";

export function RootProviders({ children }: { children: ReactNode }) {
  return (
    <>
      <CustomCursor />
      <ParticleEffect />
      {children}
    </>
  );
}
