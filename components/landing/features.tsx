"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  MessageSquareText,
  ClipboardCheck,
  Hash,
  LayoutDashboard,
  Bell,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: MessageSquareText,
    title: "Human-like Replies",
    desc: "Replies in Urdu and English that feel natural. Your customers won't know it's AI.",
    coming: false,
  },
  {
    icon: ClipboardCheck,
    title: "Smart Confirmations",
    desc: "Confirms items, quantities, delivery address, and phone number before placing the order.",
    coming: false,
  },
  {
    icon: Hash,
    title: "Order ID + Status",
    desc: "Every order gets a unique ID and real-time status tracking from pending to delivered.",
    coming: false,
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard Management",
    desc: "A clean, real-time dashboard to view, manage, and update all incoming orders.",
    coming: false,
  },
  {
    icon: Bell,
    title: "Admin Notifications",
    desc: "Instant WhatsApp alerts to your admin number with full order summary the moment an order comes in.",
    coming: false,
  },
  {
    icon: BarChart3,
    title: "Analytics-ready",
    desc: "All data structured and ready for business analytics, peak hour insights, and reporting.",
    coming: true,
  },
];

export function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="features" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">
            Everything you need to capture orders
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            Built for restaurants that want to take orders on WhatsApp without the chaos.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="group"
            >
              <div className="relative bg-card border border-border/50 rounded-3xl p-6 lg:p-8 h-full flex flex-col gap-4 overflow-hidden transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_40px_rgba(225,29,72,0.06)] hover:-translate-y-1">
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, -5, 0] }}
                      transition={{ duration: 0.5 }}
                      className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center"
                    >
                      <feature.icon className="h-5 w-5 text-primary" />
                    </motion.div>
                    {feature.coming && (
                      <Badge className="bg-primary/10 text-primary border-primary/20 text-[10px]">
                        Coming Soon
                      </Badge>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
