"use client";

import { useState } from "react";
import Link from "next/link";
import { Accordion } from "@base-ui/react/accordion";
import { Dialog } from "@base-ui/react/dialog";
import { ChevronRight, Menu, Plus, X } from "lucide-react";
import type { Route } from "next";
import { Logo } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import type { Section } from "@/content/schema";

export function MobileNav({ sections }: { sections: Section[] }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        render={
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation menu" />
        }
      >
        <Menu className="size-5" aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[70] bg-[#122a4d]/45 backdrop-blur-[2px] transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0" />
        <Dialog.Popup className="fixed inset-y-0 right-0 z-[80] flex max-h-dvh w-[min(25rem,100vw)] max-w-[100vw] flex-col overflow-hidden border-l border-[#e9e4d9] bg-[#fffefa] shadow-2xl outline-none transition-[translate,opacity] duration-200 data-starting-style:translate-x-full data-ending-style:translate-x-full">
          <Dialog.Title className="sr-only">Site navigation</Dialog.Title>
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#e9e4d9] px-5">
            <Logo />
            <Dialog.Close
              render={
                <Button variant="ghost" size="icon" aria-label="Close navigation menu" className="rounded-full text-[#334b6a] hover:bg-[#fff2dc] hover:text-[#122a4d]" />
              }
            >
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile" className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
            <Accordion.Root multiple>
              {sections.map((section) => {
                const submenuItems = [
                  ...section.items,
                  ...(section.groups?.flatMap((group) => group.items) ?? []),
                ];

                return section.items.length === 0 && !section.groups?.length ? (
                  <div key={section.id}>
                    <Link
                      href={section.href as Route}
                      onClick={() => setOpen(false)}
                      className="flex h-[52px] items-center rounded-lg px-3 text-[14px] font-semibold text-[#334b6a] transition-colors hover:bg-[#fff2dc] hover:text-[#122a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d]"
                    >
                      {section.title}
                    </Link>
                  </div>
                ) : (
                  <Accordion.Item key={section.id} value={section.id} className="border-b border-[#ece7dc]">
                    <Accordion.Header className="flex items-center gap-1 py-1">
                      <Link
                        href={section.href as Route}
                        onClick={() => setOpen(false)}
                        className="flex min-h-[48px] flex-1 items-center rounded-lg px-3 text-[14px] font-semibold text-[#334b6a] transition-colors hover:bg-[#fff2dc] hover:text-[#122a4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e19a2d]"
                      >
                        {section.title}
                      </Link>
                      <Accordion.Trigger
                        aria-label={`Open ${section.title} menu`}
                        className="flex size-10 shrink-0 items-center justify-center rounded-full text-[#a66d1e] transition-colors outline-none hover:bg-[#fff2dc] hover:text-[#122a4d] focus-visible:ring-2 focus-visible:ring-[#e19a2d] data-panel-open:bg-[#fff2dc] data-panel-open:text-[#122a4d]"
                      >
                        <Plus className="size-4 transition-transform duration-200 data-panel-open:rotate-45" aria-hidden="true" />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Panel className="pb-4 pl-2 pr-1">
                      <ul className="divide-y divide-[#e9e4d9]">
                        {submenuItems.map((item) => (
                          <li key={item.id}>
                            <Link
                              href={item.href as Route}
                              onClick={() => setOpen(false)}
                              className="flex min-h-11 items-center gap-2 rounded-md px-3 py-2 text-[14px] leading-5 text-[#536276] transition-colors hover:bg-[#fff2dc] hover:text-[#122a4d] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#e19a2d]"
                            >
                              <ChevronRight className="size-3.5 shrink-0 text-[#b3975c]" aria-hidden="true" />
                              <span>{item.title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </Accordion.Panel>
                  </Accordion.Item>
                );
              })}
            </Accordion.Root>
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
