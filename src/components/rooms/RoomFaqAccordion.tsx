"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utilities";

export interface RoomFaqItem {
  id: string;
  question: string;
  answer: string;
}

interface RoomFaqAccordionProps {
  items: RoomFaqItem[];
  roomName: string;
  variant?: "dark" | "ivory";
}

export function RoomFaqAccordion({
  items,
  roomName,
  variant = "ivory",
}: RoomFaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const isIvory = variant === "ivory";

  if (items.length === 0) return null;

  return (
    <div
      className={cn(
        "divide-y border-y",
        isIvory
          ? "divide-[#40352B]/15 border-[#40352B]/15"
          : "divide-[#F5F1E8]/10 border-[#F5F1E8]/10"
      )}
    >
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className={cn(
                  "flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left transition-colors",
                  isIvory
                    ? "text-[#151412] hover:text-[#8E6920]"
                    : "text-[#FFFFFF] hover:text-[#E3C477]"
                )}
              >
                <span className="font-serif text-xl font-medium sm:text-[22px]">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-[#C69A43] transition-transform duration-300",
                    isOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-label={`${roomName}: ${item.question}`}
              hidden={!isOpen}
              className={cn(
                "pb-5 text-sm leading-relaxed",
                isIvory ? "text-[#40352B]" : "text-[#F5F1E8]/75"
              )}
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
