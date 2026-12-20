"use client";

import { ShaderGradient, ShaderGradientCanvas } from "@shadergradient/react";
import type { Theme } from "./theme";

const palettes = {
  dark: { color1: "#092252", color2: "#397bda", color3: "#172447" },
  light: { color1: "#cfe0ff", color2: "#4f8fe8", color3: "#e9f0fb" },
};

export default function ShaderSurface({ theme }: { theme: Theme }) {
  return <ShaderGradientCanvas pixelDensity={1} pointerEvents="none" powerPreference="low-power" style={{ width: "100%", height: "100%" }}>
    <ShaderGradient control="props" type="plane" animate="on" uSpeed={0.12} uStrength={1.4} uDensity={1.2} {...palettes[theme]} lightType="3d" grain="off" cDistance={5} />
  </ShaderGradientCanvas>;
}
