"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, MapPin, X } from "lucide-react";
import { HOTEL_CONFIG } from "@/config/hotel";
import { BOOK_NOW_ACTION, PRIMARY_NAVIGATION } from "@/config/navigation";
import { cn } from "@/lib/utilities";
import { BrandLogo } from "@/components/common/BrandLogo";
import { Button } from "@/components/common/Button";
import { CallButton } from "@/components/common/CallButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  logoAvailable: boolean;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileMenu({
  isOpen,
  onClose,
  logoAvailable,
  returnFocusRef,
}: MobileMenuProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const [roomsExpanded, setRoomsExpanded] = useState(true);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
          return;
        }

        if (event.key === "Tab" && drawerRef.current) {
          const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );
          if (focusables.length === 0) return;

          const first = focusables[0];
          const last = focusables[focusables.length - 1];

          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      returnFocusRef.current?.focus();
    }
  }, [isOpen, onClose, returnFocusRef]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 xl:hidden",
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      )}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-[#080808]/80 backdrop-blur-sm transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0"
        )}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        id="nd-mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-[#C69A43]/25 bg-[#080808] shadow-2xl transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b border-[#F5F1E8]/10 px-5 py-4">
          <BrandLogo logoAvailable={logoAvailable} size="compact" />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#C69A43]/30 text-[#F5F1E8] transition-colors hover:border-[#E3C477] hover:text-[#E3C477]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Mobile Primary"
          className="flex-1 overflow-y-auto px-5 py-6"
        >
          <ul className="space-y-1">
            {PRIMARY_NAVIGATION.map((item) => (
              <li key={item.id} className="border-b border-[#F5F1E8]/8">
                {item.children?.length ? (
                  <div>
                    <div className="flex min-h-[48px] items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="flex-1 py-3 text-sm font-medium uppercase tracking-[0.16em] text-[#F5F1E8] transition-colors hover:text-[#E3C477]"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setRoomsExpanded((prev) => !prev)}
                        aria-label="Toggle room categories"
                        aria-expanded={roomsExpanded}
                        className="inline-flex h-10 w-10 items-center justify-center text-[#C69A43]"
                      >
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-200",
                            roomsExpanded && "rotate-180"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    {roomsExpanded ? (
                      <ul className="space-y-1 border-l border-[#C69A43]/30 pb-3 pl-4">
                        {item.children.map((child) => (
                          <li key={child.id}>
                            <Link
                              href={child.href}
                              onClick={onClose}
                              className="flex min-h-[40px] items-center justify-between text-xs tracking-[0.12em] text-[#F5F1E8]/80 transition-colors hover:text-[#E3C477]"
                            >
                              <span>{child.label}</span>
                              {child.meta ? (
                                <span className="text-[10px] uppercase tracking-[0.12em] text-[#C69A43]">
                                  {child.meta}
                                </span>
                              ) : null}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="flex min-h-[48px] items-center justify-between text-sm font-medium uppercase tracking-[0.16em] text-[#F5F1E8] transition-colors hover:text-[#E3C477]"
                  >
                    <span>{item.label}</span>
                    <span
                      className="h-px w-4 bg-[#C69A43]/50"
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-3">
            <Button
              href={BOOK_NOW_ACTION.href}
              variant="primary"
              size="lg"
              onClick={onClose}
              className="w-full"
            >
              {BOOK_NOW_ACTION.label}
            </Button>

            <div className="grid grid-cols-1 gap-2.5 pt-2">
              <CallButton className="w-full justify-center" />
              <WhatsAppButton
                pendingLabel="WhatsApp Booking Pending"
                className="w-full justify-center"
              />
            </div>
          </div>
        </nav>

        <div className="border-t border-[#F5F1E8]/10 bg-[#111111] px-5 py-4">
          <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F5F1E8]/70">
            <MapPin
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C69A43]"
              aria-hidden="true"
            />
            <p>
              {HOTEL_CONFIG.address.line1}, {HOTEL_CONFIG.address.line2},{" "}
              {HOTEL_CONFIG.address.cityPostal}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
