"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Map,
  Trophy,
  User,
  Settings,
  BarChart3,
  Code2,
  Flame,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { useStore } from "@/store/use-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { getLevelInfo } from "@/lib/xp";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/roadmap", label: "Roadmap", icon: Map },
  { href: "/challenges", label: "Challenges", icon: Code2 },
  { href: "/achievements", label: "Achievements", icon: Trophy },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const hydrated = useHydrated();
  const xp = useStore((s) => s.xp);
  const streak = useStore((s) => s.streak);
  const avatar = useStore((s) => s.avatar);
  const level = hydrated ? getLevelInfo(xp).level : 1;

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-lg">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-go-cyan to-violet-500 text-lg">
            🐹
          </span>
          <span className="text-lg tracking-tight">GoQuest</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={active ? "secondary" : "ghost"}
                  size="sm"
                  className={cn(active && "text-foreground")}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {hydrated && (
            <div className="hidden items-center gap-3 rounded-full border bg-card px-3 py-1.5 text-sm sm:flex">
              <span className="flex items-center gap-1 font-semibold text-amber-500">
                <Flame className="h-4 w-4" /> {streak}
              </span>
              <span className="text-muted-foreground">·</span>
              <span className="font-semibold text-go-cyan">Lv {level}</span>
              <span className="text-muted-foreground">·</span>
              <span className="font-semibold">{xp} XP</span>
            </div>
          )}
          <ThemeToggle />
          <Link href="/profile" className="hidden sm:block">
            <Button variant="ghost" size="icon" aria-label="Profile">
              <span className="text-xl">{hydrated ? avatar : <User className="h-5 w-5" />}</span>
            </Button>
          </Link>
          <Link href="/settings" className="hidden sm:block">
            <Button variant="ghost" size="icon" aria-label="Settings">
              <Settings className="h-5 w-5" />
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-t bg-background lg:hidden">
          <nav className="container grid gap-1 py-3">
            {[...navItems, { href: "/profile", label: "Profile", icon: User }, { href: "/settings", label: "Settings", icon: Settings }].map(
              (item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                  >
                    <Button
                      variant={active ? "secondary" : "ghost"}
                      className="w-full justify-start"
                    >
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </Button>
                  </Link>
                );
              },
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
