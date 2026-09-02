"use client";

import { useState } from "react";
import Link from "next/link";
import { Accordion } from "@base-ui/react/accordion";
import { Dialog } from "@base-ui/react/dialog";
import { ChevronDown, Menu, X } from "lucide-react";
import type { Route } from "next";
import { Logo } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import type { Section } from "@/content/schema";
import { getDivisionHref, getWingHref } from "@/content/wings";

export function MobileNav({ sections }: { sections: Section[] }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        render={
          <Button variant="ghost" size="icon" className="xl:hidden" aria-label="Open navigation menu" />
        }
      >
        <Menu className="size-5" aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[70] bg-navy-950/50 backdrop-blur-sm transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0" />
        <Dialog.Popup className="fixed inset-y-0 right-0 z-[80] flex w-[22rem] max-w-[88vw] flex-col border-l bg-background shadow-2xl outline-none transition-[translate,opacity] duration-200 data-starting-style:translate-x-full data-ending-style:translate-x-full">
          <Dialog.Title className="sr-only">Site navigation</Dialog.Title>
          <div className="flex h-16 shrink-0 items-center justify-between border-b px-4">
            <Logo />
            <Dialog.Close
              render={
                <Button variant="ghost" size="icon" aria-label="Close navigation menu" />
              }
            >
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-3">
            <Accordion.Root multiple>
              {sections.map((section) =>
                section.items.length === 0 && !section.wings && !section.groups?.length ? (
                  <div key={section.id}>
                    <Link
                      href={section.href as Route}
                      onClick={() => setOpen(false)}
                      className="flex h-11 items-center rounded-lg px-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                    >
                      {section.title}
                    </Link>
                  </div>
                ) : (
                  <Accordion.Item key={section.id} value={section.id} className="border-b">
                    <Accordion.Header className="flex">
                      <Accordion.Trigger className="flex h-11 flex-1 items-center justify-between rounded-lg px-3 text-sm font-semibold text-foreground transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
                        {section.title}
                        <ChevronDown
                          className="size-4 text-muted-foreground transition-transform duration-150 data-panel-open:rotate-180"
                          aria-hidden="true"
                        />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Panel className="pb-3 pl-2">
                      {section.wings ? (
                        <ul className="space-y-2">
                          {section.wings.map((wing) => (
                            <li key={wing.id}>
                              <Link
                                href={getWingHref(wing.id) as Route}
                                onClick={() => setOpen(false)}
                                className="block rounded-md px-3 py-1.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                              >
                                {wing.title}
                              </Link>
                              <ul className="mt-1 space-y-0.5 border-l-2 border-border pl-3">
                                {wing.divisions.map((division) => (
                                  <li key={division.id}>
                                    <Link
                                      href={getDivisionHref(wing.id, division.id) as Route}
                                      onClick={() => setOpen(false)}
                                      className="block rounded-md px-2 py-1.5 text-xs leading-snug text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                    >
                                      {division.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <>
                          {section.items.length > 0 ? (
                            <ul>
                              {section.items.map((item) => (
                                <li key={item.id}>
                                  <Link
                                    href={item.href as Route}
                                    onClick={() => setOpen(false)}
                                    className="block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                  >
                                    {item.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          ) : null}
                          {section.groups?.map((group) => (
                            <div key={group.title} className="mt-4 border-t pt-3">
                              <p className="px-3 text-sm font-bold text-foreground">{group.title}</p>
                              <ul className="mt-1">
                                {group.items.map((item) => (
                                  <li key={item.id}>
                                    <Link
                                      href={item.href as Route}
                                      onClick={() => setOpen(false)}
                                      className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                    >
                                      <span className="size-1.5 shrink-0 rounded-full bg-orange-500" aria-hidden="true" />
                                      {item.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </>
                      )}
                    </Accordion.Panel>
                  </Accordion.Item>
                ),
              )}
            </Accordion.Root>
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
