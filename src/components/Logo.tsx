import { Orbit } from "lucide-react";

export function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  const icon = size === "sm" ? "h-6 w-6" : "h-8 w-8";
  const text = size === "sm" ? "text-lg" : "text-xl";

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <Orbit className={`${icon} text-orbit-cyan`} />
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-orbit-violet shadow-glow-violet" />
      </div>
      <span className={`font-semibold tracking-tight ${text}`}>
        Orbit<span className="text-orbit-cyan">Tasks</span>
      </span>
    </div>
  );
}
