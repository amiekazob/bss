"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { ArrowRight, ChevronDown, CircuitBoard } from "lucide-react";
import { usePathname } from "next/navigation";
import type { Route } from "next";
import type { Section, Wing } from "@/content/schema";
import { getDivisionHref, getWingHref } from "@/content/wings";
import { cn } from "@/lib/utils";

const navItemClass =
  "flex h-10 items-center gap-1 rounded-md px-2 text-[11px] font-semibold tracking-tight text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-[popup-open]:bg-muted data-[popup-open]:text-foreground xl:text-xs";

const panelClass =
  "w-[min(74rem,calc(100vw-2rem))] overflow-hidden rounded-[1.25rem] border border-navy-900/10 bg-popover shadow-[0_24px_70px_rgb(18_42_77_/_0.2)] outline-none transition-[opacity,transform] duration-200 data-starting-style:-translate-y-1 data-starting-style:opacity-0 data-ending-style:-translate-y-1 data-ending-style:opacity-0";

function isActive(href: string, pathname: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function SectionIntro({ section }: { section: Section }) {
  return (
    <div className="relative isolate flex min-h-full flex-col overflow-hidden bg-[#10243e] px-6 py-7 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50 [background-image:linear-gradient(rgb(255_255_255_/_0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.06)_1px,transparent_1px)] [background-size:1.65rem_1.65rem]"
      />
      <div aria-hidden="true" className="absolute -bottom-14 -right-14 size-52 rounded-full border border-orange-400/20" />
      <CircuitBoard
        aria-hidden="true"
        className="absolute -right-5 top-8 size-32 rotate-[-12deg] text-white/[0.06]"
        strokeWidth={1}
      />
      <div className="relative flex flex-1 flex-col">
        <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-orange-300 uppercase">
          BSS network
        </p>
        <h2 className="mt-4 max-w-[15rem] font-display text-2xl font-bold leading-[1.05] tracking-[-0.045em] text-balance text-white">
          {section.title}
        </h2>
        <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-slate-300">{section.description}</p>
      </div>
      <NavigationMenu.Link
        closeOnClick
        render={<Link href={section.href as Route} />}
        className="relative mt-8 flex items-center justify-between rounded-lg bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition-colors outline-none hover:bg-orange-400 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#10243e]"
      >
        View overview
        <ArrowRight className="size-4" aria-hidden="true" />
      </NavigationMenu.Link>
    </div>
  );
}

function MegaMenuFrame({
  section,
  children,
}: {
  section: Section;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-[20.5rem] grid-cols-[18rem_minmax(0,1fr)]">
      <SectionIntro section={section} />
      <div className="bg-popover px-6 py-7">{children}</div>
    </div>
  );
}

function SectionPanel({ section }: { section: Section }) {
  const columns = section.items.length > 6 ? "grid-cols-3" : "grid-cols-2";

  return (
    <MegaMenuFrame section={section}>
      {section.items.length > 0 ? (
        <ul className={cn("mt-5 grid grid-flow-col grid-rows-3 gap-x-3 gap-y-1", columns)}>
          {section.items.map((item, index) => (
            <li key={item.id}>
              <NavigationMenu.Link
                closeOnClick
                render={<Link href={item.href as Route} />}
                className="group flex min-h-16 items-center gap-3 rounded-lg px-3 py-2.5 transition-colors outline-none hover:bg-orange-50 focus-visible:bg-orange-50 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="w-5 font-mono text-[10px] font-semibold text-orange-600/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-orange-700">
                  {item.title}
                </span>
                <ArrowRight
                  className="ml-auto size-3.5 shrink-0 -translate-x-1 text-orange-500 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                  aria-hidden="true"
                />
              </NavigationMenu.Link>
            </li>
          ))}
        </ul>
      ) : null}
      {section.groups?.map((group) => (
        <div key={group.title} className="mt-6 border-t border-border pt-5">
          <p className="text-sm font-bold text-foreground">{group.title}</p>
          <ul className="mt-2 grid gap-1 sm:grid-cols-2">
            {group.items.map((item) => (
              <li key={item.id}>
                <NavigationMenu.Link
                  closeOnClick
                  render={<Link href={item.href as Route} />}
                  className="group flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors outline-none hover:bg-orange-50 hover:text-orange-700 focus-visible:bg-orange-50 focus-visible:text-orange-700 focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="size-1.5 shrink-0 rounded-full bg-orange-500" aria-hidden="true" />
                  <span>{item.title}</span>
                </NavigationMenu.Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </MegaMenuFrame>
  );
}

function WingsPanel({ section, wings }: { section: Section; wings: Wing[] }) {
  return (
    <MegaMenuFrame section={section}>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold tracking-[0.16em] text-orange-600 uppercase">Wings &amp; divisions</p>
          <p className="mt-1 text-sm text-muted-foreground">The organisational structure of the society</p>
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">{wings.length} wings</span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {wings.map((wing) => (
          <div key={wing.id} className="rounded-xl bg-muted/60 p-4">
            <NavigationMenu.Link
              closeOnClick
              render={<Link href={getWingHref(wing.id) as Route} />}
              className="group flex items-start justify-between gap-3 rounded-md text-sm font-semibold text-foreground outline-none hover:text-orange-700 focus-visible:ring-2 focus-visible:ring-ring"
            >
              {wing.title}
              <ArrowRight className="mt-0.5 size-3.5 shrink-0 text-orange-500 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </NavigationMenu.Link>
            <p className="mt-1 text-[11px] text-muted-foreground">{wing.deanTitle}</p>
            <ul className="mt-3 space-y-0.5 border-l border-orange-200 pl-3">
              {wing.divisions.map((division) => (
                <li key={division.id}>
                  <NavigationMenu.Link
                    closeOnClick
                    render={<Link href={getDivisionHref(wing.id, division.id) as Route} />}
                    className="block rounded-md py-1 text-xs leading-snug text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {division.title}
                  </NavigationMenu.Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </MegaMenuFrame>
  );
}

export function DesktopNav({ sections }: { sections: Section[] }) {
  const pathname = usePathname();

  return (
    <NavigationMenu.Root
      aria-label="Primary navigation"
      delay={80}
      closeDelay={150}
      className="hidden justify-self-center xl:block"
    >
      <NavigationMenu.List className="flex items-center gap-0.5 whitespace-nowrap">
        {sections.map((section) => {
          if (section.items.length === 0 && !section.wings && !section.groups?.length) {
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
                className={panelClass}
              >
                {section.wings ? <WingsPanel section={section} wings={section.wings} /> : <SectionPanel section={section} />}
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
