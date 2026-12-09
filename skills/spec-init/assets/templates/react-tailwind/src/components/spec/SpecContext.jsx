"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const SpecContext = createContext(null);

/**
 * 仕様書モードのレジストリ。
 * 各 <Spec> が自身を register し、DOM の出現順（document order）で No を自動採番する。
 * enabled=false のときは登録も採番も行わない（通常モードは完全に透過）。
 */
export function SpecProvider({ enabled, children }) {
  const [items, setItems] = useState([]);

  const register = useCallback((item) => {
    setItems((prev) => {
      const idx = prev.findIndex((p) => p.id === item.id);
      if (idx === -1) return [...prev, item];
      const next = [...prev];
      next[idx] = item;
      return next;
    });
  }, []);

  const unregister = useCallback((id) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  }, []);

  // DOM 上の出現順で並べ替え → 視覚順と一致した No を振る
  const ordered = useMemo(() => {
    const arr = [...items];
    arr.sort((a, b) => {
      if (!a.node || !b.node) return 0;
      const pos = a.node.compareDocumentPosition(b.node);
      if (pos & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
      if (pos & Node.DOCUMENT_POSITION_PRECEDING) return 1;
      return 0;
    });
    return arr.map((it, i) => ({ ...it, no: i + 1 }));
  }, [items]);

  const value = useMemo(
    () => ({ enabled, register, unregister, ordered }),
    [enabled, register, unregister, ordered],
  );

  return <SpecContext.Provider value={value}>{children}</SpecContext.Provider>;
}

export function useSpecContext() {
  return useContext(SpecContext);
}
