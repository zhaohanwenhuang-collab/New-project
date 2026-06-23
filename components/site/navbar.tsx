"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Clapperboard, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "首页" },
  { href: "/projects", label: "作品案例" },
  { href: "/about", label: "关于我们" },
  { href: "/contact", label: "联系我们" }
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-white/10 bg-black/56 shadow-2xl backdrop-blur-2xl"
          : "bg-transparent"
      )}
    >
      <nav className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-md border border-blue-300/30 bg-white/8 shadow-glow">
            <Clapperboard className="h-5 w-5 text-blue-200" />
          </span>
          <span className="text-sm font-semibold uppercase tracking-[0.24em] text-white">
            AI Film Studio
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white/70 transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Button asChild size="sm">
            <Link href="/admin">CMS</Link>
          </Button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-md border border-white/12 bg-white/8 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="切换导航菜单"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      {open ? (
        <div className="border-t border-white/10 bg-black/90 px-4 py-5 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-base text-white/80"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild>
              <Link href="/admin">进入后台</Link>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
