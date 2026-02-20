"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  PhoneOff,
  ClockAlert,
  FileX,
  Users,
  MessageSquareText,
  ClipboardCheck,
  Hash,
  Bell,
  LayoutDashboard,
  BarChart3,
} from "lucide-react";

const problems = [
  { icon: PhoneOff, text: "Missed calls during rush hours" },
  { icon: ClockAlert, text: "Late-night orders go unanswered" },
  { icon: FileX, text: "No order record or tracking" },
  { icon: Users, text: "Staff overwhelmed with order calls" },
];

const solutions = [
  { icon: MessageSquareText, text: "AI handles WhatsApp orders 24/7" },
  { icon: ClipboardCheck, text: "Smart confirmations: items, qty, address" },
  { icon: Hash, text: "Auto Order ID + status tracking" },
  { icon: Bell, text: "Instant admin notifications" },
  { icon: LayoutDashboard, text: "Live dashboard for all orders" },
  { icon: BarChart3, text: "Analytics-ready data from day one" },
];

export function ProblemSolution() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">
            The problem is real. The solution is simple.
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            Restaurants lose orders every day. Tastiq Ai makes sure that stops.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Problems */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="bg-card border border-border/50 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-8 w-8 rounded-lg bg-rose-950/50 flex items-center justify-center">
                  <PhoneOff className="h-4 w-4 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  Problems restaurants face
                </h3>
              </div>
              <div className="flex flex-col gap-4">
                {problems.map((item, i) => (
                  <motion.div
                    key={item.text}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 border border-border/30"
                  >
                    <div className="h-9 w-9 shrink-0 rounded-lg bg-rose-950/30 flex items-center justify-center">
                      <item.icon className="h-4 w-4 text-rose-400" />
                    </div>
                    <span className="text-sm text-muted-foreground">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Solutions */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-card border border-primary/20 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <ClipboardCheck className="h-4 w-4 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    How Tastiq Ai fixes it
                  </h3>
                </div>
                <div className="flex flex-col gap-4">
                  {solutions.map((item, i) => (
                    <motion.div
                      key={item.text}
                      initial={{ opacity: 0, x: 20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 border border-primary/10"
                    >
                      <div className="h-9 w-9 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                        <item.icon className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-sm text-foreground/90">{item.text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
