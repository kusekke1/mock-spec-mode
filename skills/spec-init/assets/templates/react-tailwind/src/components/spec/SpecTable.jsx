"use client";

import { useSpecContext } from "./SpecContext";

const COLS = [
  { key: "no", label: "No", className: "w-12 text-center" },
  { key: "labelJa", label: "ラベル(JP)" },
  { key: "labelEn", label: "ラベル(EN)" },
  { key: "key", label: "項目キー" },
  { key: "source", label: "データ由来" },
  { key: "type", label: "型" },
  { key: "contexts", label: "表示文脈" },
  { key: "format", label: "フォーマット/選択肢(JP)" },
  { key: "formatEn", label: "フォーマット/選択肢(EN)" },
  { key: "required", label: "必須" },
  { key: "note", label: "備考(JP)" },
  { key: "noteEn", label: "備考(EN)" },
];

const formatValue = (key, value) => {
  if (key === "required") return value ? "◯" : "—";
  if (value == null || value === "") return "—";
  if (Array.isArray(value)) return value.length ? value.join(" / ") : "—";
  return String(value);
};

// note 列に「vX.X 追加」「vX.X 変更」を含む行はバージョン追加・変更の差分行として強調する。
// 例: 「v1.1 追加」「v2.0 変更（labelJa）」→ 該当
const isVersionMarked = (note) =>
  /v\d+(?:\.\d+)+\s*(?:追加|変更)/.test(note ?? "");

/** 仕様書モード時に画面下部へ出す「番号 → 項目定義」の対応表。 */
export function SpecTable() {
  const ctx = useSpecContext();
  const items = ctx?.ordered ?? [];

  return (
    <section className="mt-10 border-t-2 border-pink-300 px-6 pb-16 pt-6">
      <div className="mb-4 flex items-center gap-2">
        <span className="inline-flex items-center rounded bg-pink-500 px-2 py-1 text-xs font-bold text-white">
          仕様書モード
        </span>
        <h2 className="text-lg font-semibold">
          画面項目定義（{items.length} 項目）
        </h2>
        <span className="text-xs text-gray-500">
          仕様の編集は spec/*.md（再ビルドで反映）
        </span>
      </div>
      <div className="mb-2 flex items-center gap-3 text-xs text-gray-500">
        <span className="inline-flex items-center gap-1">
          <span className="inline-block h-3 w-3 rounded-sm bg-yellow-100 ring-1 ring-yellow-300" />
          バージョン追加・変更
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="inline-block h-3 w-3 rounded-sm bg-red-50 ring-1 ring-red-300" />
          仕様未定義（typo の疑い）
        </span>
      </div>
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-sm">
          <thead className="bg-pink-50">
            <tr>
              {COLS.map((c) => (
                <th
                  key={c.key}
                  className={`whitespace-nowrap px-3 py-2 text-left text-xs font-medium text-gray-600 ${c.className ?? ""}`}
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((it) => {
              const versionMarked = isVersionMarked(it.note);
              const rowBg = it._missing
                ? "bg-red-50"
                : versionMarked
                  ? "bg-yellow-50"
                  : "";
              return (
                <tr
                  key={it.id}
                  className={`border-t border-gray-100 align-top ${rowBg}`}
                  title={
                    it._missing
                      ? `spec/*.md に未定義: id="${it.key}"`
                      : versionMarked
                        ? `バージョン差分: ${it.note}`
                        : undefined
                  }
                >
                  {COLS.map((c) => (
                    <td
                      key={c.key}
                      className={`px-3 py-2 ${c.key === "no" ? "text-center font-bold text-pink-600" : "text-gray-700"} ${c.key === "source" || c.key === "key" ? "font-mono text-xs" : ""}`}
                    >
                      {formatValue(c.key, it[c.key])}
                    </td>
                  ))}
                </tr>
              );
            })}
            {items.length === 0 && (
              <tr>
                <td
                  colSpan={COLS.length}
                  className="px-3 py-6 text-center text-gray-400"
                >
                  この画面には注釈付き項目がまだありません。
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
