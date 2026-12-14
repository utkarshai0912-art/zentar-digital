"use client";

import { cn } from "@/lib/utils";
import { Menu, X, LogOut, User } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import AuthModal from "@/components/auth/AuthModal";
import { useAuth } from "@/lib/auth-context";

const navLinks = [
  { label: "Systems", href: "#services" },
  { label: "Trades", href: "#solutions" },
  { label: "Demo", href: "#voice-demo" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const { user, loading, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openLogin = () => {
    setAuthMode("login");
    setAuthModalOpen(true);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border"
            : "bg-transparent border-b border-transparent",
        )}
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-foreground">
            <span className="inline-block w-2 h-2 rounded-full bg-primary" />
            <span>Zentar Digital</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-secondary hover:text-foreground transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {loading ? (
              <div className="w-16 h-8 rounded-lg bg-surface-light" />
            ) : user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-light border border-border">
                  {user.photoURL ? (
                    <Image
                      src={user.photoURL}
                      alt="Account avatar"
                      width={20}
                      height={20}
                      className="w-5 h-5 rounded-full"
                    />
                  ) : (
                    <User className="w-4 h-4 text-secondary" strokeWidth={1.5} />
                  )}
                  <span className="text-xs text-foreground max-w-[100px] truncate">
                    {user.displayName || user.email?.split("@")[0]}
                  </span>
                </div>
                <button
                  onClick={signOut}
                  className="p-2 text-muted hover:text-foreground transition-colors duration-150 rounded-lg hover:bg-surface-light cursor-pointer"
                  title="Sign out"
                >
                  <LogOut className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={openLogin}
                  className="text-sm text-secondary hover:text-foreground transition-colors duration-150 cursor-pointer"
                >
                  Sign in
                </button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => (window.location.href = "#contact")}
                >
                  Book audit
                </Button>
              </>
            )}
          </div>

          <button
            type="button"
            className="md:hidden p-2 text-secondary hover:text-foreground cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </nav>

        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-surface px-6 py-4 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-sm text-secondary hover:text-foreground transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-border flex items-center justify-between gap-3">
              {!loading && !user && (
                <button
                  type="button"
                  onClick={() => {
                    openLogin();
                    setMobileOpen(false);
                  }}
                  className="text-sm text-secondary hover:text-foreground cursor-pointer"
                >
                  Sign in
                </button>
              )}
              <Button
                variant="primary"
                size="sm"
                className="ml-auto"
                onClick={() => {
                  window.location.href = "#contact";
                  setMobileOpen(false);
                }}
              >
                Book audit
              </Button>
            </div>
          </div>
        )}
      </header>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
      />
    </>
  );
}
