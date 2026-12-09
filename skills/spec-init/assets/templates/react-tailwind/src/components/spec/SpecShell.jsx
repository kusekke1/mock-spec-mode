"use client";

import { useEffect, useState } from "react";

import { SpecProvider } from "./SpecContext";
import { SpecModeToggle } from "./SpecModeToggle";
import { SpecTable } from "./SpecTable";

/**
 * 仕様書モードの土台。URL クエリ ?spec=1 で初期 ON、右下トグルで切替（URL も同期）。
 * (mock)/layout.jsx から子要素（各画面）を包んで使う。
 *
 * 副作用（history.replaceState）は setState updater の外側に出す（React 19 で
 * 「Cannot update a component while rendering a different component」警告になるため）。
 */
export default function SpecShell({ children }) {
  const [enabled, setEnabled] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // 初回 mount で URL の ?spec=1 を読み込み state に反映する。
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setEnabled(params.get("spec") === "1");
    setHydrated(true);
  }, []);

  // enabled の変化を URL の ?spec=1 に同期。hydrate 完了後のみ書き換える。
  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams(window.location.search);
    if (enabled) params.set("spec", "1");
    else params.delete("spec");
    const qs = params.toString();
    window.history.replaceState(
      null,
      "",
      qs ? `${window.location.pathname}?${qs}` : window.location.pathname,
    );
  }, [enabled, hydrated]);

  const toggle = () => setEnabled((prev) => !prev);

  return (
    <SpecProvider enabled={enabled}>
      {children}
      <SpecModeToggle enabled={enabled} onToggle={toggle} />
      {enabled && <SpecTable />}
    </SpecProvider>
  );
}
