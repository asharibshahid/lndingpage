"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  Hash,
  Bell,
  LayoutDashboard,
  Play,
  Check,
  MapPin,
  Phone,
} from "lucide-react";

export function Hero({ onDemoClick }: { onDemoClick: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const mockY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <section
      ref={containerRef}
      id="product"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Cursor spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0 hidden lg:block"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(225,29,72,0.06), transparent 70%)`,
        }}
      />

      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Copy */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6 }}
            >
              <Badge
                variant="outline"
                className="border-primary/30 text-primary bg-primary/5 px-4 py-1.5 text-xs font-medium"
              >
                AI-Powered WhatsApp Ordering
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1] text-balance"
            >
              Orders on WhatsApp.{" "}
              <span className="text-primary">Delivered like a human.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground leading-relaxed max-w-lg"
            >
              AI-powered WhatsApp order bot that confirms orders, saves them to
              your dashboard, and alerts your admin instantly.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              <Button
                onClick={onDemoClick}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-8 text-base h-12"
              >
                Request a Demo
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-border text-foreground hover:bg-secondary rounded-xl px-8 text-base h-12 gap-2"
              >
                <Play className="h-4 w-4 fill-current" />
                Watch 60s Demo
              </Button>
            </motion.div>

            {/* Trust bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              {[
                { icon: Clock, label: "24/7 Replies" },
                { icon: Hash, label: "Order IDs" },
                { icon: Bell, label: "Admin Alerts" },
                { icon: LayoutDashboard, label: "Dashboard" },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground"
                >
                  <Icon className="h-3.5 w-3.5 text-primary" />
                  {label}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right - Mocks */}
          <motion.div
            initial={{ opacity: 0, x: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ y: mockY }}
            className="relative"
          >
            {/* Animated gradient border */}
            <div className="animated-border rounded-3xl p-[1px]">
              <div className="bg-card rounded-3xl p-6 relative overflow-hidden noise-overlay">
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* WhatsApp mock */}
                  <div className="bg-secondary/60 rounded-2xl p-4 flex flex-col gap-3">
                    <div className="flex items-center gap-2 pb-2 border-b border-border/50">
                      <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center">
                        <span className="text-xs font-bold text-[#0a0a0a]">W</span>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-foreground">Tastiq Ai Bot</p>
                        <p className="text-[10px] text-muted-foreground">online</p>
                      </div>
                    </div>

                    {/* Chat bubbles */}
                    <div className="flex flex-col gap-2">
                      <ChatBubble
                        align="right"
                        text="Assalam o Alaikum, mujhe 2 Zinger burger chahiye"
                        time="7:22 PM"
                        delay={0.5}
                      />
                      <ChatBubble
                        align="left"
                        text="Walaikum Assalam! 2x Zinger Burger. Delivery address aur phone number share kar dein."
                        time="7:22 PM"
                        delay={0.8}
                      />
                      <ChatBubble
                        align="right"
                        text="Block 5, Gulshan. 0300-1234567"
                        time="7:23 PM"
                        delay={1.1}
                      />
                      <ChatBubble
                        align="left"
                        text="Order confirmed! Order ID: #ORD-1042. Status: Pending. Aapko jald update milega."
                        time="7:23 PM"
                        delay={1.4}
                        hasCheck
                      />
                    </div>
                  </div>

                  {/* Dashboard mock */}
                  <div className="bg-secondary/60 rounded-2xl p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between pb-2 border-b border-border/50">
                      <p className="text-xs font-semibold text-foreground">
                        Order Dashboard
                      </p>
                      <Badge className="bg-primary/10 text-primary border-primary/20 text-[10px]">
                        Live
                      </Badge>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.6, duration: 0.4 }}
                      className="bg-background/50 rounded-xl p-3 flex flex-col gap-2.5 border border-border/30"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-primary font-semibold">
                          #ORD-1042
                        </span>
                        <Badge className="bg-amber-500/10 text-amber-400 border-amber-500/20 text-[10px]">
                          Pending
                        </Badge>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-muted-foreground">
                            2x Zinger Burger
                          </span>
                          <span className="text-foreground font-medium">Rs. 1,200</span>
                        </div>
                      </div>
                      <div className="border-t border-border/30 pt-2 flex flex-col gap-1">
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          Block 5, Gulshan
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                          <Phone className="h-3 w-3" />
                          0300-1234567
                        </div>
                      </div>
                      <div className="flex justify-between items-center border-t border-border/30 pt-2">
                        <span className="text-[10px] text-muted-foreground">
                          Total
                        </span>
                        <span className="text-sm font-bold text-foreground">
                          Rs. 1,200
                        </span>
                      </div>
                    </motion.div>

                    {/* Mini order list */}
                    <div className="flex flex-col gap-1.5">
                      {[
                        { id: "#ORD-1041", status: "Delivered", items: "3x Chicken Karahi" },
                        { id: "#ORD-1040", status: "In Progress", items: "1x Family Deal" },
                      ].map((order) => (
                        <motion.div
                          key={order.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 0.6 }}
                          transition={{ delay: 1.8, duration: 0.4 }}
                          className="flex items-center justify-between py-1.5 px-2 rounded-lg bg-background/30"
                        >
                          <div className="flex flex-col">
                            <span className="text-[10px] font-mono text-muted-foreground">
                              {order.id}
                            </span>
                            <span className="text-[10px] text-muted-foreground/70">
                              {order.items}
                            </span>
                          </div>
                          <span
                            className={`text-[9px] px-1.5 py-0.5 rounded ${
                              order.status === "Delivered"
                                ? "bg-emerald-500/10 text-emerald-400"
                                : "bg-sky-500/10 text-sky-400"
                            }`}
                          >
                            {order.status}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ChatBubble({
  align,
  text,
  time,
  delay,
  hasCheck,
}: {
  align: "left" | "right";
  text: string;
  time: string;
  delay: number;
  hasCheck?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.3 }}
      className={`flex ${align === "right" ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-3 py-2 ${
          align === "right"
            ? "bg-[#005C4B] text-[#e9edef]"
            : "bg-[#202c33] text-[#e9edef]"
        }`}
      >
        <p className="text-[11px] leading-relaxed">{text}</p>
        <div className="flex items-center justify-end gap-1 mt-0.5">
          <span className="text-[9px] opacity-60">{time}</span>
          {hasCheck && <Check className="h-2.5 w-2.5 text-sky-400" />}
        </div>
      </div>
    </motion.div>
  );
}
