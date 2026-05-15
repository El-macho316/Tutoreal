"use client";

import Link from "next/link";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  Menu,
  X,
  GraduationCap,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

type UserRole = "STUDENT" | "TUTOR" | null;

interface MockUser {
  name: string;
  role: UserRole;
  avatar?: string;
}

// Mock auth state — replace with real auth context later
const mockUser: MockUser | null = null;
// Uncomment to test logged-in states:
// const mockUser: MockUser = { name: "Jane Doe", role: "STUDENT" };
// const mockUser: MockUser = { name: "Prof. Smith", role: "TUTOR" };

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const user = mockUser;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span>TutorHub</span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link
              href="/tutors"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Find Tutors
            </Link>
            <Link
              href="/subjects"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Subjects
            </Link>
            <Link
              href="/how-it-works"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              How It Works
            </Link>
          </nav>

          {/* Desktop Auth Section */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <LoggedInMenu user={user} />
            ) : (
              <>
                <Link
                  href="/login"
                  className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  className={cn(buttonVariants({ variant: "default", size: "sm" }))}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 pb-4 pt-2 space-y-3">
          <MobileNavLink href="/tutors" onClick={() => setMenuOpen(false)}>
            Find Tutors
          </MobileNavLink>
          <MobileNavLink href="/subjects" onClick={() => setMenuOpen(false)}>
            Subjects
          </MobileNavLink>
          <MobileNavLink href="/how-it-works" onClick={() => setMenuOpen(false)}>
            How It Works
          </MobileNavLink>

          <div className="pt-2 border-t border-border space-y-2">
            {user ? (
              <>
                <div className="flex items-center gap-2 py-2">
                  <Avatar className="w-7 h-7">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">{user.name}</span>
                  <Badge variant="secondary" className="text-xs">
                    {user.role}
                  </Badge>
                </div>
                <Link
                  href="/dashboard"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "w-full justify-center"
                  )}
                >
                  Dashboard
                </Link>
                <button
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "sm" }),
                    "w-full"
                  )}
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "w-full justify-center"
                  )}
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  className={cn(
                    buttonVariants({ variant: "default", size: "sm" }),
                    "w-full justify-center"
                  )}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

function LoggedInMenu({ user }: { user: MockUser }) {
  return (
    <div className="flex items-center gap-3">
      {user.role === "TUTOR" && (
        <Link
          href="/dashboard/tutor"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          <BookOpen className="w-4 h-4 mr-1" />
          My Profile
        </Link>
      )}
      {user.role === "STUDENT" && (
        <Link
          href="/dashboard/student"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          <LayoutDashboard className="w-4 h-4 mr-1" />
          Dashboard
        </Link>
      )}
      <div className="flex items-center gap-2 pl-1 border-l border-border">
        <Avatar className="w-8 h-8">
          <AvatarImage src={user.avatar} />
          <AvatarFallback className="text-xs">{user.name[0]}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-medium">{user.name}</span>
          <Badge variant="secondary" className="text-[10px] h-4 px-1">
            {user.role}
          </Badge>
        </div>
        <button
          className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "ml-1")}
          title="Log out"
        >
          <LogOut className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}

function MobileNavLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
    >
      {children}
    </Link>
  );
}
