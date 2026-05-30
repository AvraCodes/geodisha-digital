"use client";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

/**
 * Lightweight static ambient background.
 * Replaces the old animated blur(100px) + mix-blend-mode gradient stack,
 * which re-rasterized every frame and destroyed scroll performance.
 * Same warm-orange palette, painted once, composited cheaply.
 */
export const BackgroundGradientAnimation = ({
  children,
  className,
  containerClassName,
}: {
  // remaining props kept for API compatibility (ignored)
  [key: string]: unknown;
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && theme === "dark";

  const light =
    "radial-gradient(55% 45% at 50% -5%, rgba(249,115,22,0.12), transparent 70%)," +
    "radial-gradient(45% 40% at 100% 15%, rgba(255,165,0,0.10), transparent 70%)," +
    "radial-gradient(45% 40% at 0% 55%, rgba(249,90,10,0.07), transparent 70%)," +
    "linear-gradient(180deg, #faf8f5 0%, #f3f0eb 100%)";
  const dark =
    "radial-gradient(55% 45% at 50% -5%, rgba(255,69,0,0.20), transparent 70%)," +
    "radial-gradient(45% 40% at 100% 15%, rgba(255,140,0,0.12), transparent 70%)," +
    "radial-gradient(45% 40% at 0% 55%, rgba(249,115,22,0.12), transparent 70%)," +
    "linear-gradient(180deg, #140500 0%, #0a0000 100%)";

  return (
    <div
      className={cn("absolute inset-0 overflow-hidden top-0 left-0", containerClassName)}
      style={{ background: isDark ? dark : light, backgroundAttachment: "fixed" }}
    >
      {children ? <div className={cn("relative z-10 h-full w-full", className)}>{children}</div> : null}
    </div>
  );
};
