"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  // スクロール量に合わせて、ヘッダー下の水色の線を伸ばす
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href.replace(/\/$/, ""));

  const navItems = site.nav.filter((n) => n.href !== "/" && n.href !== "/contact/");

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-porcelain transition-shadow duration-300 ${
        scrolled ? "border-transparent shadow-[0_6px_24px_-12px_rgba(14,42,71,0.35)]" : "border-line/80"
      }`}
    >
      <span
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-ai via-pipe to-sky"
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-20 md:px-8">
        <Link href="/" aria-label={`${site.name} トップページ`}>
          <Logo />
        </Link>

        <nav aria-label="メインメニュー" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[14px]">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative py-2 transition-colors hover:text-ai ${
                    isActive(item.href)
                      ? "text-ai after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-ai"
                      : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact/"
                data-magnet
                className="inline-flex items-center rounded-sm bg-ai px-5 py-2.5 text-white transition-colors hover:bg-ai-bright"
              >
                お問い合わせ
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] rounded-sm bg-ink"
          >
            <span className="sr-only">{open ? "メニューを閉じる" : "メニューを開く"}</span>
            <span
              className={`block h-px w-5 bg-white transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`block h-px w-5 bg-white transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* スマホのメニュー：右からすっと出る引き出し。後ろは薄暗くし、そこを押しても閉じる */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-x-0 bottom-0 top-16 bg-ink/55 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        id="mobile-menu"
        inert={!open}
        className={`drawer fixed bottom-0 right-0 top-16 w-[84%] max-w-[360px] overflow-y-auto bg-ink text-white shadow-[-24px_0_48px_-24px_rgba(0,0,0,0.6)] lg:hidden ${
          open ? "is-open" : ""
        }`}
      >
        <nav aria-label="モバイルメニュー" className="px-6 py-8">
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {site.nav.map((item, i) => (
              <li key={item.href} className="drawer-item" style={{ ["--i" as string]: i }}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex items-center justify-between py-4 font-display text-lg tracking-[0.12em]"
                >
                  {item.label}
                  <span aria-hidden="true" className="h-px w-6 bg-sky" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="drawer-item mt-8 space-y-3 text-sm" style={{ ["--i" as string]: site.nav.length }}>
            <Link href="/contact/" className="block rounded-sm border border-sky py-3.5 text-center text-sky">
              問い合わせフォーム
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
