"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu } from "lucide-react";
import { BOOK_NOW_ACTION, PRIMARY_NAVIGATION } from "@/config/navigation";
import { cn } from "@/lib/utilities";
import { BrandLogo } from "@/components/common/BrandLogo";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { MobileMenu } from "./MobileMenu";

interface HeaderProps {
  logoAvailable: boolean;
}

export function Header({ logoAvailable }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!openDropdownId) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        dropdownWrapperRef.current &&
        !dropdownWrapperRef.current.contains(event.target as Node)
      ) {
        setOpenDropdownId(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdownId(null);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [openDropdownId]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          isScrolled
            ? "border-b border-[#C69A43]/20 bg-[#080808]/95 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-[#080808]/85 via-[#080808]/45 to-transparent"
        )}
      >
        <Container className="flex h-20 items-center justify-between gap-2 sm:gap-4">
          <BrandLogo
            logoAvailable={logoAvailable}
            size="compact"
            className="min-w-0 shrink-0"
          />

          {/* Desktop Navigation (>= 1280px) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center xl:flex xl:gap-7"
          >
            {PRIMARY_NAVIGATION.map((item) => {
              if (!item.children?.length) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="nd-nav-link"
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openDropdownId === item.id;
              return (
                <div
                  key={item.id}
                  ref={dropdownWrapperRef}
                  className="relative flex items-center gap-1"
                  onMouseEnter={() => setOpenDropdownId(item.id)}
                  onMouseLeave={() => setOpenDropdownId(null)}
                >
                  <Link href={item.href} className="nd-nav-link">
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-label={`${item.label} categories menu`}
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() =>
                      setOpenDropdownId((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] text-[#F5F1E8]/80 transition-colors hover:text-[#E3C477]"
                  >
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        isOpen && "rotate-180 text-[#E3C477]"
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen ? (
                    <div
                      role="menu"
                      aria-label={`${item.label} categories`}
                      className="absolute top-full left-0 z-50 w-64 pt-3"
                    >
                      <div className="border border-[#C69A43]/30 bg-[#0C0C0C] py-2 shadow-2xl">
                        {item.children.map((child, idx) => (
                          <Link
                            key={child.id}
                            href={child.href}
                            role="menuitem"
                            onClick={() => setOpenDropdownId(null)}
                            className={cn(
                              "flex items-center justify-between px-4 py-2.5 text-xs tracking-[0.1em] text-[#F5F1E8] transition-colors hover:bg-[#191919] hover:text-[#E3C477]",
                              idx === 0 &&
                                "mb-1 border-b border-[#F5F1E8]/10 pb-3 font-semibold uppercase text-[#E3C477]"
                            )}
                          >
                            <span>{child.label}</span>
                            {child.meta ? (
                              <span className="text-[10px] uppercase tracking-[0.14em] text-[#C69A43]/80">
                                {child.meta}
                              </span>
                            ) : null}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center xl:flex">
            <Button
              href={BOOK_NOW_ACTION.href}
              variant="primary"
              size="sm"
              className="px-5"
            >
              {BOOK_NOW_ACTION.label}
            </Button>
          </div>

          {/* Mobile & Tablet Actions (< 1280px): Accessible Book Now + Hamburger */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3 xl:hidden">
            <Link
              href={BOOK_NOW_ACTION.href}
              className="nd-btn nd-btn-primary min-h-[38px] px-3 py-2 text-[10px] tracking-[0.13em] sm:min-h-[42px] sm:px-4 sm:text-[11px]"
            >
              {BOOK_NOW_ACTION.label}
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
              aria-controls="nd-mobile-menu"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-[#C69A43]/35 bg-[#080808]/75 text-[#F5F1E8] transition-colors hover:border-[#E3C477] hover:text-[#E3C477]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        logoAvailable={logoAvailable}
        returnFocusRef={menuButtonRef}
      />
    </>
  );
}
