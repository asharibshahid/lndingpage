"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  MessageCircle,
  Bot,
  Database,
  LayoutDashboard,
  Bell,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Customer messages on WhatsApp",
    desc: "A customer sends a message to your WhatsApp number with their order - in Urdu, English, or both.",
    icon: MessageCircle,
  },
  {
    num: "02",
    title: "AI confirms order details",
    desc: "The AI bot confirms items, quantities, delivery address, and phone number in a natural conversation.",
    icon: Bot,
  },
  {
    num: "03",
    title: "Order saved + Admin alerted",
    desc: "Order gets a unique ID, is saved to your dashboard, and your admin receives an instant notification.",
    icon: Database,
  },
];

const workflowSteps = [
  { icon: MessageCircle, label: "WhatsApp" },
  { icon: Bot, label: "AI Agent" },
  { icon: Database, label: "Database" },
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Bell, label: "Admin" },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="how-it-works" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">
            How it works
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            Three steps. Zero complexity. Your orders start flowing in minutes.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative grid lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {/* Animated connector - desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 -translate-y-1/2 px-16 z-0">
            <motion.svg
              viewBox="0 0 900 4"
              className="w-full h-1"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
            >
              <motion.line
                x1="0"
                y1="2"
                x2="900"
                y2="2"
                stroke="var(--primary)"
                strokeWidth="2"
                strokeDasharray="8 4"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
              />
            </motion.svg>
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.2 }}
              className="relative z-10"
            >
              <div className="bg-card border border-border/50 rounded-3xl p-8 h-full flex flex-col gap-4 hover:border-primary/30 transition-colors duration-300">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-primary font-bold bg-primary/10 rounded-lg px-2.5 py-1">
                    {step.num}
                  </span>
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <step.icon className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mini workflow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="bg-card border border-border/50 rounded-2xl p-6 lg:p-8"
        >
          <div className="flex flex-wrap items-center justify-center gap-3 lg:gap-4">
            {workflowSteps.map((item, i) => (
              <div key={item.label} className="flex items-center gap-3 lg:gap-4">
                <div className="flex flex-col items-center gap-1.5">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-[10px] text-muted-foreground font-medium">
                    {item.label}
                  </span>
                </div>
                {i < workflowSteps.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-primary/40 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
