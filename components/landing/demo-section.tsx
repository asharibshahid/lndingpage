"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Play, MessageSquareText, ClipboardCheck, LayoutDashboard, Bell, Zap } from "lucide-react";

const highlights = [
  { icon: MessageSquareText, text: "Real WhatsApp conversation flow" },
  { icon: ClipboardCheck, text: "AI confirmation in Urdu + English" },
  { icon: LayoutDashboard, text: "Dashboard order creation in real-time" },
  { icon: Bell, text: "Admin notification on WhatsApp" },
  { icon: Zap, text: "End-to-end in under 30 seconds" },
];

export function DemoSection({ onDemoClick }: { onDemoClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="demo" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Video placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30, filter: "blur(10px)" }}
            animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.6 }}
            className="relative cursor-pointer"
            onClick={() => setModalOpen(true)}
          >
            <div className="relative bg-card border border-border/50 rounded-3xl overflow-hidden aspect-video flex items-center justify-center">
              {/* Background pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
              <div className="absolute inset-0 noise-overlay" />

              {/* Play button with ripple */}
              <div className="relative z-10 flex flex-col items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative h-20 w-20 rounded-full bg-primary flex items-center justify-center group cursor-pointer"
                  aria-label="Play demo video"
                >
                  {/* Ripple rings */}
                  <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping" />
                  <span className="absolute -inset-3 rounded-full bg-primary/10 animate-pulse" />
                  <Play className="h-8 w-8 text-primary-foreground ml-1 relative z-10" />
                </motion.button>
                <p className="text-sm text-muted-foreground font-medium">
                  Watch the 60-second demo
                </p>
              </div>
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30, filter: "blur(10px)" }}
            animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">
                See Tastiq Ai in action
              </h2>
              <p className="text-muted-foreground mt-3">
                Watch how a real order flows from WhatsApp to your dashboard in seconds.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                What you will see in the demo
              </p>
              {highlights.map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 border border-border/30"
                >
                  <div className="h-8 w-8 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                    <item.icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-sm text-foreground/90">{item.text}</span>
                </motion.div>
              ))}
            </div>

            <Button
              onClick={onDemoClick}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl w-fit px-8 h-12 text-base"
            >
              Get a Live Demo
            </Button>
          </motion.div>
        </div>
      </div>

      <Dialog open={modalOpen} onOpenChange={(open) => {
        setModalOpen(open);
        if (!open && videoRef.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
      }}>
        <DialogContent className="bg-card border-border text-card-foreground p-0 max-w-4xl w-full max-h-[90vh] overflow-hidden rounded-2xl">
          <video
            ref={videoRef}
            src="/whatsappvid.mp4"
            controls
            autoPlay
            playsInline
            preload="metadata"
            className="w-full h-full object-contain"
          />
        </DialogContent>
      </Dialog>
    </section>
  );
}
