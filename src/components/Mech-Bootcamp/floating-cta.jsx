

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { CountdownTimer } from "./countdowntimer";

export function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white/95 backdrop-blur-xl transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <div className="hidden items-center gap-4 sm:flex">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Starts in
          </span>

          <div className="text-gray-900 [&_*]:text-gray-900">
  <CountdownTimer variant="compact" />
</div>
          {/* <CountdownTimer variant="compact"  /> */}
        </div>

        <div className="flex items-center gap-3 sm:hidden">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-600 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600"></span>
          </span>
          <span className="text-xs font-semibold text-gray-900">
            Only 8 seats left
          </span>
        </div>

        <a
          href="/mech/bootcamp/checkout"
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
        >
          <span className="hidden sm:inline">Secure My Spot</span>
          <span className="sm:hidden">Register Now</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}