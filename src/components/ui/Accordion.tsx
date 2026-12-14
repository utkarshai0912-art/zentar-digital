"use client";

import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface AccordionItem {
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export default function Accordion({ items, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.title}
            className="surface-card rounded-xl overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex items-center justify-between p-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
            >
              <span className="text-base font-medium text-foreground pr-4">
                {item.title}
              </span>
              <ChevronDown
                className={cn(
                  "w-4 h-4 text-muted transition-transform duration-150 shrink-0",
                  isOpen && "rotate-180 text-foreground",
                )}
                strokeWidth={1.5}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-sm text-secondary leading-relaxed border-t border-border pt-4">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
