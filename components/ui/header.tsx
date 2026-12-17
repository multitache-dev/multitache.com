"use client";
import { useState } from "react";
import { Menu, ArrowUpRight } from "lucide-react";
import Logo from "./logo";
import { Button, buttonVariants } from "./button";
import { Sheet, SheetTitle, SheetContent, SheetTrigger } from "./sheet";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation as links } from "./navigation";
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const navigation = links.map(([href, label]) => (
    <Link
      key={href}
      aria-current={
        pathname === href || (pathname === "/realisations" && href === "/services")
          ? "page"
          : undefined
      }
      href={href}
      onClick={() => setOpen(false)}
      className="flex min-h-12 items-center justify-between gap-2 underline-offset-4 hover:underline aria-[current=page]:underline"
    >
      {label}
      <ArrowUpRight className="size-5 lg:hidden" />
    </Link>
  ));
  return (
    <header className="bg-sage sticky top-0 z-30">
      <div className="mx-auto flex min-h-16 w-[90%] max-w-[1512px] items-center gap-2 lg:min-h-[74px] lg:w-[96%] lg:justify-between">
        <Link href="/" aria-label="Multitâche, accueil" className="flex min-h-11 items-center">
          <Logo />
        </Link>
        <nav
          aria-label="Navigation principale"
          className="hidden gap-6 font-normal lg:flex xl:gap-10 xl:text-xl"
        >
          {navigation}
        </nav>
        <Link
          href="/contact"
          className={buttonVariants({
            variant: "sunshine",
            className: "ml-auto min-h-11 px-4 lg:ml-0 lg:w-[121px] lg:px-6 lg:text-base",
          })}
        >
          Contact
        </Link>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="size-11 lg:hidden"
                aria-label="Ouvrir le menu"
              />
            }
          >
            <Menu className="size-6" />
          </SheetTrigger>
          <SheetContent className="font-outfit text-forest overflow-y-auto p-6">
            <SheetTitle className="text-forest text-xl font-bold">Menu</SheetTitle>
            <nav
              aria-label="Navigation mobile"
              className="divide-sage-border grid divide-y text-base"
            >
              {navigation}
              <Link href="/contact" className="py-4" onClick={() => setOpen(false)}>
                Contact
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
