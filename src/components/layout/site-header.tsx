"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";

// Main navigation links for the desktop header
const mainNavLinks = [
  { title: "Markets", href: "/#markets" },
  { title: "Portfolio", href: "/portfolio" },
  { title: "About", href: "/#about" },
  { title: "Pricing", href: "/#pricing" },
  { title: "Contact", href: "/contact" },
];

// All navigation links for the mobile sheet menu
const allNavLinks = [
  { title: "Home", href: "/" },
  { title: "Markets", href: "/#markets" },
  { title: "Portfolio", href: "/portfolio" },
  { title: "About", href: "/#about" },
  { title: "Pricing", href: "/#pricing" },
  { title: "Testimonials", href: "/#testimonials" },
  { title: "Partners", href: "/#partners" },
  { title: "FAQ", href: "/#faq" },
  { title: "Contact", href: "/contact" },
];


export function SiteHeader() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Icons.logo className="h-6 w-6" />
          <span className="font-bold sm:inline-block font-headline">
            Myriad Markets
          </span>
        </Link>
        <nav className="hidden md:flex items-center space-x-1 text-sm font-medium">
          {mainNavLinks.map((link) => {
            // Active state is only for non-hash links
            const isActive = !link.href.startsWith('/#') && pathname === link.href;
            return (
              <Link
                key={link.title}
                href={link.href}
                className={cn(
                  "px-3 py-2 rounded-md transition-colors text-foreground/70 hover:text-foreground",
                  isActive && "text-foreground bg-muted"
                )}
              >
                {link.title}
              </Link>
            )
          })}
        </nav>
        <div className="flex flex-1 items-center justify-end gap-2">
          <Button asChild variant="ghost" className="hidden md:inline-flex">
            <Link href="#">Log In</Link>
          </Button>
          <Button asChild className="hidden md:inline-flex">
            <Link href="#">Sign Up</Link>
          </Button>
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col w-full max-w-xs p-6">
              <Link href="/" className="flex items-center mb-8" onClick={() => setIsMobileMenuOpen(false)}>
                <Icons.logo className="h-6 w-6 mr-2" />
                <span className="font-bold font-headline text-lg">Myriad Markets</span>
              </Link>
              <nav className="flex flex-col space-y-1">
                {allNavLinks.map((link) => (
                  <Link
                    key={link.title}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "text-lg rounded-md px-3 py-2 text-foreground/70 transition-colors hover:text-foreground hover:bg-muted",
                      pathname === link.href && "text-foreground bg-muted font-semibold"
                    )}
                  >
                    {link.title}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-2 pt-6">
                <Button asChild variant="secondary" size="lg" className="w-full">
                    <Link href="#">Log In</Link>
                </Button>
                <Button asChild size="lg" className="w-full">
                    <Link href="#">Sign Up</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
