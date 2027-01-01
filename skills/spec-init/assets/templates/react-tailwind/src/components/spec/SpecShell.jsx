"use client";

import { useEffect, useState } from "react";

import { SpecProvider } from "./SpecContext";
import { SpecModeToggle } from "./SpecModeToggle";
import { SpecTable } from "./SpecTable";

/**
 * 仕様書モードの土台。URL クエリ ?spec=1 で初期 ON、右下トグルで切替（URL も同期）。
 * URL を書き換えるのはトグルを押したときだけ。ほかのクエリと # 以降は残す。
 * (mock)/layout.jsx から子要素（各画面）を包んで使う。
 *
 * 副作用（history.replaceState）は setState updater の外側に出す（React 19 で
 * 「Cannot update a component while rendering a different component」警告になるため）。
 */
export default function SpecShell({ children }) {
  const [enabled, setEnabled] = useState(false);

  // 初回 mount で URL の ?spec=1 を読み込み state に反映する。
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setEnabled(params.get("spec") === "1");
  }, []);

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);

    const { pathname, search, hash } = window.location;
    const params = new URLSearchParams(search);
    if (next) params.set("spec", "1");
    else params.delete("spec");
    const qs = params.toString();
    window.history.replaceState(
      null,
      "",
      `${pathname}${qs ? `?${qs}` : ""}${hash}`,
    );
  };

  return (
    <SpecProvider enabled={enabled}>
      {children}
      <SpecModeToggle enabled={enabled} onToggle={toggle} />
      {enabled && <SpecTable />}
    </SpecProvider>
  );
}
