import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2">
              <Icons.logo className="h-6 w-6" />
              <span className="font-bold font-headline text-lg">Myriad Markets</span>
            </Link>
            <p className="mt-4 max-w-xs text-foreground/70">
              Trade on the outcomes of future events. The social prediction market platform.
            </p>
          </div>
          <div>
            <h4 className="font-headline font-semibold">Platform</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="/#markets" className="text-foreground/70 hover:text-foreground">Markets</Link></li>
              <li><Link href="/portfolio" className="text-foreground/70 hover:text-foreground">Portfolio</Link></li>
              <li><Link href="/#pricing" className="text-foreground/70 hover:text-foreground">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-semibold">Company</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="/#about" className="text-foreground/70 hover:text-foreground">About Us</Link></li>
              <li><Link href="/careers" className="text-foreground/70 hover:text-foreground">Careers</Link></li>
              <li><Link href="/#partners" className="text-foreground/70 hover:text-foreground">Partners</Link></li>
              <li><Link href="/events" className="text-foreground/70 hover:text-foreground">Events</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-semibold">Resources</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="/#faq" className="text-foreground/70 hover:text-foreground">FAQ</Link></li>
              <li><Link href="/contact" className="text-foreground/70 hover:text-foreground">Contact</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-foreground">Terms of Service</Link></li>
              <li><Link href="#" className="text-foreground/70 hover:text-foreground">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col md:flex-row justify-between items-center border-t pt-6">
          <p className="text-sm text-foreground/60">
            &copy; {currentYear} Myriad Markets. All rights reserved.
          </p>
          <div className="flex items-center gap-1 mt-4 md:mt-0">
             <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Twitter">
                    <Twitter className="h-5 w-5" />
                </Link>
             </Button>
             <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="GitHub">
                    <Github className="h-5 w-5" />
                </Link>
             </Button>
             <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="LinkedIn">
                    <Linkedin className="h-5 w-5" />
                </Link>
             </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
