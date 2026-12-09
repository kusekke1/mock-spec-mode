"use client";

import { createContext, useContext, useMemo } from "react";

const SpecScreenContext = createContext(null);

/**
 * 仕様書モード（?spec=1）で使う「画面キー」を Context に置くだけの Provider。
 * <SpecScreen name="orders-detail">...</SpecScreen> で画面ルートを包むと、
 * 配下の <Spec id="..."> が SPEC_DATA[name]?.[id] でメタを引けるようになる。
 *
 * DOM ラッパーは出さない（children をそのまま返す）ので、レイアウトに一切影響しない。
 */
export function SpecScreen({ name, children }) {
  const value = useMemo(() => ({ name }), [name]);
  return (
    <SpecScreenContext.Provider value={value}>
      {children}
    </SpecScreenContext.Provider>
  );
}

export function useSpecScreen() {
  return useContext(SpecScreenContext);
}
