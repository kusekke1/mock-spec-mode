"use client";

import { cn } from "./cn";

/** 右下に固定表示する仕様書モードの ON/OFF トグル。 */
export function SpecModeToggle({ enabled, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-lg ring-1 transition",
        enabled
          ? "bg-pink-500 text-white ring-pink-600 hover:bg-pink-600"
          : "bg-white text-gray-700 ring-gray-300 hover:bg-gray-50",
      )}
    >
      <span
        className={cn(
          "h-2 w-2 rounded-full",
          enabled ? "bg-white" : "bg-pink-500",
        )}
      />
      仕様書モード {enabled ? "ON" : "OFF"}
    </button>
  );
}
