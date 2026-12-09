"use client";

import { useEffect, useId, useRef } from "react";

import { cn } from "./cn";

import { SPEC_DATA } from "./spec-data.generated";
import { useSpecContext } from "./SpecContext";
import { useSpecScreen } from "./SpecScreenContext";

/**
 * 画面要素を囲み、仕様書モード時にピンクの番号バッジ＋枠を重ねるラッパー。
 * 通常モードでは children をそのまま返す（DOM 不変・レイアウト影響なし）。
 *
 * 仕様メタ（labelJa / source / type / contexts / format / required / note）は
 * spec/*.md → scripts/build-spec.mjs → SPEC_DATA に外部化済み。
 * 画面側は <Spec id="key" /> と書くだけ。親に <SpecScreen name="..."> が必要。
 *
 * meta が引けない場合は赤枠で表示し、対応表でも赤背景で警告する（typo / md 漏れの検知）。
 */
export function Spec({ id, inline = false, children }) {
  const ctx = useSpecContext();
  const screenCtx = useSpecScreen();
  const reactId = useId();
  const ref = useRef(null);
  const enabled = !!ctx?.enabled;
  const screen = screenCtx?.name;
  const meta = screen ? SPEC_DATA[screen]?.[id] : undefined;
  const missing = !meta;

  useEffect(() => {
    if (!enabled || !ctx) return undefined;
    ctx.register({
      id: reactId,
      node: ref.current,
      key: id,
      ...(meta ?? {}),
      _missing: missing,
    });
    return () => ctx.unregister(reactId);
    // meta はビルド時に静的に決まるため依存配列に含めない（含めると再登録ループ）。
  }, [enabled, reactId, id, missing]);

  if (!enabled) return children;

  const no = ctx?.ordered.find((it) => it.id === reactId)?.no;
  const Wrapper = inline ? "span" : "div";

  return (
    <Wrapper
      ref={ref}
      className={cn(
        "relative rounded-sm ring-1",
        missing ? "ring-red-500" : "ring-pink-300/70",
        inline ? "inline-block" : "block",
      )}
      title={
        missing
          ? `仕様メタ未定義: id="${id}" / screen="${screen ?? "?"}". spec/*.md に行を追加してください。`
          : undefined
      }
    >
      <span
        className={cn(
          "pointer-events-none absolute -left-2.5 -top-2.5 z-20 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded px-1 text-[11px] font-bold leading-none text-white shadow ring-2 ring-white",
          missing ? "bg-red-600" : "bg-pink-500",
        )}
      >
        {no ?? "·"}
      </span>
      {children}
    </Wrapper>
  );
}
