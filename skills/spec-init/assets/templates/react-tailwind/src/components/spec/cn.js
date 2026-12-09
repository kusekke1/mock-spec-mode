/** クラス名をつなぐ。false や undefined などの空の値は除く。 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
