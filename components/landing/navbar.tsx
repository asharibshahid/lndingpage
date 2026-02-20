"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Product", href: "#product" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Demo", href: "#demo" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px -50% 0px" }
    );

    navLinks.forEach((link) => {
      const el = document.querySelector(link.href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border/50"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">O</span>
            </div>
            <span className="text-foreground font-bold text-xl tracking-tight">
              Tastiq Ai
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
                {activeSection === link.href && (
                  <motion.div
                    layoutId="active-nav"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-4 bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          <div className="hidden lg:block">
            <Button
              onClick={() => router.push('https://zappsolutions.pro/zapps/ps/flexform/vf/96ed6eab67c0fd6b9cc30e47ecdf2799?with_logo=1')}
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-6"
            >
              Request Demo
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden"
            >
              <div className="flex flex-col px-6 py-4 gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <Button
                  onClick={() => {
                    setMobileOpen(false);
                    router.push('https://zappsolutions.pro/zapps/ps/flexform/vf/96ed6eab67c0fd6b9cc30e47ecdf2799?with_logo=1');
                  }}
                  className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl"
                >
                  Request Demo
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Demo Dialog */}
      <DemoDialog open={demoOpen} onOpenChange={setDemoOpen} />
    </>
  );
}

export function DemoDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-border text-card-foreground sm:max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-foreground">Request a Demo</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            See Tastiq Ai in action for your restaurant. We will get back to you
            within 24 hours.
          </DialogDescription>
        </DialogHeader>
        <form
          className="flex flex-col gap-4 mt-2"
          onSubmit={(e) => {
            e.preventDefault();
            onOpenChange(false);
          }}
        >
          <div className="flex flex-col gap-2">
            <Label htmlFor="name" className="text-foreground">Name</Label>
            <Input id="name" placeholder="Your name" className="bg-secondary border-border text-foreground" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="business" className="text-foreground">Business Name</Label>
            <Input id="business" placeholder="Restaurant name" className="bg-secondary border-border text-foreground" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="phone" className="text-foreground">Phone</Label>
            <Input id="phone" placeholder="+92 300 1234567" className="bg-secondary border-border text-foreground" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="branches" className="text-foreground">Number of Branches</Label>
            <Input
              id="branches"
              placeholder="e.g. 3"
              type="number"
              className="bg-secondary border-border text-foreground"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="message" className="text-foreground">Message (optional)</Label>
            <Textarea
              id="message"
              placeholder="Tell us about your needs..."
              className="bg-secondary border-border text-foreground resize-none"
              rows={3}
            />
          </div>
          <Button
            type="submit"
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl"
          >
            Submit Request
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
