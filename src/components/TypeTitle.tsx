"use client";

import { useEffect, useState } from "react";

/**
 * 見出しを1文字ずつ打ち込むように表示する（タイピング演出）。
 * - 読み上げソフトと検索エンジンには、最初から全文が渡る
 * - 「視差効果を減らす」設定の方には、動かさず全文を表示する
 * - 長い見出しでも待たせないよう、全体で約1.4秒に収める
 */
export function TypeTitle({ text, delay = 450 }: { text: string; delay?: number }) {
  const chars = Array.from(text);
  // null＝まだ動かしていない（全文を表示）
  const [shown, setShown] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShown(0);
    setDone(false);
    const per = Math.min(110, 1400 / Math.max(1, chars.length));
    let n = 0;
    let timer = 0;
    const tick = () => {
      n += 1;
      setShown(n);
      if (n < chars.length) timer = window.setTimeout(tick, per);
      else timer = window.setTimeout(() => setDone(true), 1600);
    };
    timer = window.setTimeout(tick, delay);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const n = shown ?? chars.length;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="type-title">
        {chars.slice(0, n).join("")}
        {shown !== null && <span className={`type-caret ${done ? "is-done" : ""}`} />}
        <span className="opacity-0">{chars.slice(n).join("")}</span>
      </span>
    </>
  );
}
