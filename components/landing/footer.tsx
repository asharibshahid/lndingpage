"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function FinalCTA({ onDemoClick }: { onDemoClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.6 }}
          className="relative bg-card border border-primary/20 rounded-3xl p-10 lg:p-16 text-center overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-60 h-60 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center gap-6">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground max-w-2xl text-balance leading-tight">
              Stop missing orders. Start taking them on WhatsApp.
            </h2>
            <p className="text-muted-foreground max-w-lg text-lg">
              Join restaurants that are already using AI to capture every single
              order, 24/7.
            </p>
            <Button
              onClick={onDemoClick}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-10 h-14 text-lg"
            >
              Request a Demo
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="pb-8 pt-4">
      <div className="mx-auto max-w-7xl px-6">
        <Separator className="bg-border/50 mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-md bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xs">O</span>
            </div>
            <span className="text-foreground font-semibold text-sm">Tastiq Ai</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
            <a href="#product" className="hover:text-foreground transition-colors">
              Product
            </a>
            <a href="#features" className="hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#pricing" className="hover:text-foreground transition-colors">
              Pricing
            </a>
            <a href="#faq" className="hover:text-foreground transition-colors">
              FAQ
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://zappsconsulting.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Zapps Consulting
            </a>
            <a
              href="https://pinetech.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              PineTech
            </a>
          </div>
        </div>

        <p className="text-center text-[11px] text-muted-foreground/60 mt-8">
          Tastiq Ai. Built for restaurants that mean business.
        </p>
      </div>
    </footer>
  );
}
