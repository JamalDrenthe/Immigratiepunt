import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { Logo } from "@/components/Logo";
import { getMember } from "@/lib/auth";

export function Header() {
  const { t } = useTranslation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      setIsMobileMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [isMobileMenuOpen]);

  const navItems = [
    { href: "/#services", label: t('header.services'), page: "/" },
    { href: "/over-ons", label: t('header.about', 'Over ons'), page: "/over-ons" },
    { href: "/vacatures", label: t('header.careers', 'Vacatures'), page: "/vacatures" },
    { href: "/help-mee", label: t('header.helpMee'), page: "/help-mee" },
    { href: "/contact", label: t('header.contact', 'Contact'), page: "/contact" },
    { href: "/#faq", label: t('header.faq'), page: "/" },
  ];

  const isActive = (item: { href: string; page: string }) =>
    item.href.startsWith("/#") ? false : location === item.page;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e6dfd8] bg-[#faf9f5]/95 backdrop-blur">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center" onClick={() => setIsMobileMenuOpen(false)}>
          <Logo />
        </Link>

        <Button
          ref={menuButtonRef}
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          className="rounded-lg"
          aria-label={t("header.menu", "Menu")}
          aria-expanded={isMobileMenuOpen}
          aria-controls="immigratiepunt-navigation"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </Button>
      </div>

      {isMobileMenuOpen && (
        <nav id="immigratiepunt-navigation" aria-label={t("header.menu", "Menu")} className="border-t border-[#e6dfd8] bg-[#faf9f5] max-h-[calc(100dvh-4rem)] overflow-y-auto md:absolute md:right-4 md:top-full md:w-80 md:rounded-b-2xl md:border md:shadow-xl">
          <div className="container mx-auto space-y-1 px-4 py-4">
            {navItems.map((item) =>
              item.href.startsWith("/#") ? (
                <a
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#3d3d3a] hover:bg-[#efe9de]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#3d3d3a] hover:bg-[#efe9de]"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-current={isActive(item) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ),
            )}
            <Link
              href={getMember() ? "/account" : "/inloggen"}
              className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#3d3d3a] hover:bg-[#efe9de]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span>{getMember() ? t('header.account') : t('header.login')}</span>
              {getMember()?.role === "admin" && (
                <span className="rounded bg-purple-100 px-1.5 py-0.5 text-[10px] font-semibold text-purple-700">Admin</span>
              )}
            </Link>
            <Link
              href="/registreren"
              className="mt-2 block rounded-lg bg-primary px-3 py-2.5 text-center text-sm font-medium text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t('header.register')}
            </Link>
            <div className="border-t border-[#e6dfd8] pt-3">
              <LanguageSwitcher mobile={true} />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
