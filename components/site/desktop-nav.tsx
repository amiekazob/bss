"use client";

import Link from "next/link";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { ArrowRight, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import type { Route } from "next";
import type { Section, Wing } from "@/content/schema";
import { getDivisionHref, getWingHref } from "@/content/wings";
import { cn } from "@/lib/utils";

const navItemClass =
  "flex h-10 items-center gap-1 rounded-md px-2 text-[10px] font-semibold tracking-tight text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-[popup-open]:bg-muted data-[popup-open]:text-foreground xl:text-[11px]";

const panelClass =
  "rounded-2xl border bg-popover p-2 shadow-xl outline-none transition-[opacity,scale] duration-150 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0";

function isActive(href: string, pathname: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function SectionPanel({ section }: { section: Section }) {
  return (
    <div className="grid grid-cols-2 gap-1">
      {section.items.map((item) => (
        <NavigationMenu.Link
          key={item.id}
          closeOnClick
          render={<Link href={item.href as Route} />}
          className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          {item.title}
        </NavigationMenu.Link>
      ))}
      <NavigationMenu.Link
        closeOnClick
        render={<Link href={section.href as Route} />}
        className="col-span-2 mt-1 flex items-center justify-between rounded-lg bg-accent/70 px-3 py-2.5 text-sm font-semibold text-accent-foreground transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
      >
        View {section.title}
        <ArrowRight className="size-4" aria-hidden="true" />
      </NavigationMenu.Link>
    </div>
  );
}

function WingsPanel({ wings }: { wings: Wing[] }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4 px-3 pb-3 pt-2">
        <div>
          <p className="text-sm font-semibold text-foreground">Wings &amp; Divisions</p>
          <p className="text-xs text-muted-foreground">The organisational structure of the society</p>
        </div>
        <NavigationMenu.Link
          closeOnClick
          render={<Link href={"/wings" as Route} />}
          className="flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-primary transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
        >          Explore all wings
          <ArrowRight className="size-4" aria-hidden="true" />
        </NavigationMenu.Link>
      </div>
      <div className="grid grid-cols-2 gap-2 pb-2 lg:grid-cols-3">
        {wings.map((wing) => (
          <div key={wing.id} className="rounded-xl border bg-card p-3">
            <NavigationMenu.Link
              closeOnClick
              render={<Link href={getWingHref(wing.id) as Route} />}
              className="block rounded-md text-sm font-semibold text-foreground transition-colors outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
            >
              {wing.title}
            </NavigationMenu.Link>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{wing.deanTitle}</p>
            <ul className="mt-2 space-y-0.5">
              {wing.divisions.map((division) => (
                <li key={division.id}>
                  <NavigationMenu.Link
                    closeOnClick
                    render={<Link href={getDivisionHref(wing.id, division.id) as Route} />}
                    className="block rounded-md px-2 py-1 text-xs leading-snug text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {division.title}
                  </NavigationMenu.Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DesktopNav({ sections }: { sections: Section[] }) {
  const pathname = usePathname();

  return (
    <NavigationMenu.Root
      aria-label="Primary navigation"
      delay={80}
      closeDelay={150}
      className="hidden lg:block"
    >
      <NavigationMenu.List className="flex items-center gap-0.5 whitespace-nowrap">
        {sections.map((section) => {
          if (section.items.length === 0 && !section.wings) {
            return (
              <NavigationMenu.Item key={section.id}>
                <NavigationMenu.Link
                  closeOnClick
                  active={isActive(section.href, pathname)}
                  render={<Link href={section.href as Route} />}
                  className={cn(
                    navItemClass,
                    isActive(section.href, pathname) && "text-primary hover:text-primary",
                  )}
                >
                  {section.title}
                </NavigationMenu.Link>
              </NavigationMenu.Item>
            );
          }

          return (
            <NavigationMenu.Item key={section.id} value={section.id}>
              <NavigationMenu.Trigger
                className={cn(
                  navItemClass,
                  isActive(section.href, pathname) && "text-primary hover:text-primary",
                )}
              >
                {section.title}
                <NavigationMenu.Icon className="transition-transform duration-150 data-[popup-open]:rotate-180">
                  <ChevronDown className="size-3.5" aria-hidden="true" />
                </NavigationMenu.Icon>
              </NavigationMenu.Trigger>
              <NavigationMenu.Content
                className={cn(
                  panelClass,
                  section.wings ? "w-[min(66rem,calc(100vw-2rem))]" : "w-[min(34rem,calc(100vw-2rem))]",
                )}
              >
                {section.wings ? <WingsPanel wings={section.wings} /> : <SectionPanel section={section} />}
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          );
        })}
      </NavigationMenu.List>
      <NavigationMenu.Portal>
        <NavigationMenu.Positioner sideOffset={6} className="z-[60]">
          <NavigationMenu.Popup className="max-h-[var(--available-height)] outline-none">
            <NavigationMenu.Viewport className="origin-top" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}
