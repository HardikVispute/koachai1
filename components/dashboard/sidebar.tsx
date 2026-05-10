"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ClipboardList,
  MessageCircleQuestion,
  TrendingUp,
  Home,
  BookOpen,
  Settings,
  User,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Flame,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const mainNavItems = [
  { id: "home", label: "Dashboard", icon: Home },
  { id: "practice-tests", label: "Practice Tests", icon: ClipboardList },
  { id: "ai-doubt-solver", label: "AI Doubt Solver", icon: MessageCircleQuestion },
  { id: "progress-analytics", label: "Progress Analytics", icon: TrendingUp },
];

const secondaryNavItems = [
  { id: "study-materials", label: "Study Materials", icon: BookOpen },
  { id: "profile", label: "Profile", icon: User },
  { id: "settings", label: "Settings", icon: Settings },
];

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-sidebar-foreground">JEE Prep</span>
              <span className="text-xs text-muted-foreground">Monk Mode</span>
            </div>
          )}
        </Link>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-sidebar-foreground"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Streak indicator */}
      {!collapsed && (
        <div className="mx-3 mb-4 flex items-center gap-2 rounded-lg bg-secondary/50 px-3 py-2">
          <Flame className="h-4 w-4 text-warning" />
          <span className="text-xs text-muted-foreground">
            <span className="font-medium text-warning">12 day</span> streak
          </span>
        </div>
      )}
      {collapsed && (
        <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/50">
          <Flame className="h-4 w-4 text-warning" />
        </div>
      )}

      <Separator className="bg-sidebar-border" />

      {/* Main Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        <div className={cn("mb-2", collapsed ? "px-2" : "px-3")}>
          {!collapsed && <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Main</span>}
        </div>
        {mainNavItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              activeSection === item.id
                ? "bg-sidebar-accent text-sidebar-primary"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
            )}
          >
            <item.icon className={cn("h-5 w-5 shrink-0", activeSection === item.id && "text-primary")} />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}

        <Separator className="my-4 bg-sidebar-border" />

        <div className={cn("mb-2", collapsed ? "px-2" : "px-3")}>
          {!collapsed && <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Resources</span>}
        </div>
        {secondaryNavItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              activeSection === item.id
                ? "bg-sidebar-accent text-sidebar-primary"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
            )}
          >
            <item.icon className={cn("h-5 w-5 shrink-0", activeSection === item.id && "text-primary")} />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* User Section */}
      <div className="border-t border-sidebar-border p-3">
        <div className={cn("flex items-center gap-3 rounded-lg px-3 py-2", collapsed && "justify-center px-0")}>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20">
            <User className="h-4 w-4 text-primary" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-medium text-sidebar-foreground">Arjun K.</span>
              <span className="text-xs text-muted-foreground">JEE 2025</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
