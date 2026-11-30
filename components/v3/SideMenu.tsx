"use client";

import { motion, useMotionValue } from "framer-motion";
import DockItem from "@/components/v3/DockItem";
import { entrance } from "@/components/v3/entrance";

interface MenuSection {
  id: string;
  label: string;
  start: number;
  count: number;
}

interface SideMenuProps {
  sections: MenuSection[];
  active: number;
  onSelect: (step: number) => void;
}

const SideMenu = ({ sections, active, onSelect }: SideMenuProps) => {
  const pointerY = useMotionValue(Infinity);

  return (
    <motion.nav
      {...entrance(1.05, { x: 40 })}
      // Centering goes through motion, which owns this element's transform.
      style={{ translateY: "-50%" }}
      aria-label="Sections"
      // Mouse only: a touch has no hover, so nothing should stay enlarged.
      onPointerMove={(event) => {
        if (event.pointerType === "mouse") pointerY.set(event.clientY);
      }}
      onPointerLeave={() => pointerY.set(Infinity)}
      className="absolute right-3 md:right-8 top-1/2 z-30 flex flex-col items-end gap-5 py-4 lg:pl-6"
    >
      {sections.map((section) => {
        const current =
          active >= section.start && active < section.start + section.count;

        return (
          <div key={section.id} className="flex flex-col items-end gap-3">
            <DockItem
              pointerY={pointerY}
              peak={1.65}
              onClick={() => onSelect(section.start)}
              aria-label={section.label}
              aria-current={current ? "true" : undefined}
              className={`flex items-center gap-3 text-[length:calc(var(--m)*0.875rem)] leading-tight hover:text-primary hover:cursor-pointer transition-colors duration-200 ${
                current ? "text-primary" : "text-ink-faint"
              }`}
            >
              <span className="hidden lg:inline">{section.label}</span>
              <span
                className={`h-px bg-current ${
                  current
                    ? "w-[calc(var(--m)*1.25rem)] lg:w-[calc(var(--m)*2.5rem)]"
                    : "w-[calc(var(--m)*0.75rem)] lg:w-[calc(var(--m)*1.25rem)]"
                }`}
              />
            </DockItem>

            {current && section.count > 1 && (
              <div className="flex flex-col items-end">
                {Array.from({ length: section.count }, (_, index) => {
                  const step = section.start + index;
                  return (
                    <DockItem
                      key={step}
                      pointerY={pointerY}
                      peak={2}
                      onClick={() => onSelect(step)}
                      aria-label={`${section.label} ${index + 1} of ${section.count}`}
                      aria-current={active === step ? "step" : undefined}
                      className="flex justify-end p-1 hover:cursor-pointer"
                    >
                      <span
                        className={`block w-[calc(var(--m)*0.375rem)] rounded-full transition-colors duration-300 ${
                          active === step
                            ? "h-[calc(var(--m)*1rem)] bg-primary"
                            : "h-[calc(var(--m)*0.375rem)] bg-ink-ghost"
                        }`}
                      />
                    </DockItem>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </motion.nav>
  );
};

export default SideMenu;
