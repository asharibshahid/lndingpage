"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const monthlyPlans = [
  {
    name: "Starter Plan",
    desc: "Perfect for small single-branch restaurants",
    price: 5000,
    subtext: null,
    features: [
      "1 WhatsApp number",
      "1,000 messages per month",
      "AI chat in Urdu + English",
      "Custom AI personality (basic tone setup)",
      "Admin dashboard access",
      "Order notifications on WhatsApp",
      "Free standard support",
    ],
    extraUsage: {
      title: "Extra Usage",
      items: ["Rs. 400 per 100 extra messages"],
    },
    recommended: false,
  },
  {
    name: "Pro Plan",
    desc: "For growing / serious restaurants",
    price: 12000,
    subtext: null,
    features: [
      "Up to 3 WhatsApp numbers",
      "5,000 messages per month included",
      "Advanced Custom AI personality (brand tone + upsell behavior)",
      "Full Admin dashboard + analytics",
      "Priority support (fast response)",
      "Dedicated VPS environment",
      "Multi-branch ready",
      "Custom menu updates",
      "Performance monitoring",
    ],
    extraUsage: {
      title: "Extra Usage",
      items: ["Rs. 300 per 100 extra messages"],
    },
    recommended: true,
  },
];

const yearlyPlans = [
  {
    name: "Annual Starter Plan",
    desc: "Perfect for small single-branch restaurants",
    price: 70000,
    subtext: "(Equivalent ~ Rs 9,000 / month)",
    features: [
      "1 WhatsApp Number",
      "1,500 Messages / month included",
      "AI Chat (Urdu + English)",
      "Custom AI Personality",
      "Admin Dashboard Access",
      "Standard Support",
      "VPS Hosting Included",
    ],
    extraUsage: {
      title: "OpenAI Usage Beyond Included",
      items: ["Customer billed at actual cost (approx Rs 350–400 per 100 messages)"],
    },
    recommended: false,
  },
  {
    name: "Annual Growth Plan",
    desc: "For growing / serious restaurants",
    price: 85000,
    subtext: "(~ Rs 15,000 / month value)",
    features: [
      "Up to 3 WhatsApp Numbers",
      "5,000 Messages / month included",
      "Advanced AI Personality (Upsell behavior)",
      "Full Analytics Dashboard",
      "Priority Support",
      "Dedicated VPS",
      "Multi-Branch Support",
      "Performance Monitoring",
    ],
    extraUsage: {
      title: "OpenAI Usage Beyond Included",
      items: ["Billed at actual usage cost (transparent monthly report)"],
    },
    recommended: true,
  },
];

export function Pricing({ onDemoClick }: { onDemoClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [yearly, setYearly] = useState(false);

  const plans = yearly ? yearlyPlans : monthlyPlans;

  return (
    <section ref={ref} id="pricing" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">
            Simple, transparent pricing
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            Start capturing orders today. Scale when you are ready.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <span
              className={`text-sm ${!yearly ? "text-foreground font-medium" : "text-muted-foreground"}`}
            >
              Monthly
            </span>
            <button
              onClick={() => setYearly(!yearly)}
              className={`relative h-7 w-12 rounded-full transition-colors duration-300 ${
                yearly ? "bg-primary" : "bg-secondary"
              }`}
              aria-label="Toggle yearly pricing"
            >
              <span
                className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-foreground transition-transform duration-300 ${
                  yearly ? "translate-x-5" : ""
                }`}
              />
            </button>
            <span
              className={`text-sm ${yearly ? "text-foreground font-medium" : "text-muted-foreground"}`}
            >
              Yearly
            </span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              className="group"
            >
              <div
                className={`relative bg-card rounded-3xl p-8 h-full flex flex-col border transition-all duration-300 ${
                  plan.recommended
                    ? "border-primary/40 shadow-[0_0_40px_rgba(225,29,72,0.1)]"
                    : "border-border/50 hover:border-primary/20"
                }`}
              >
                {plan.recommended && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground border-0 px-4 py-1">
                    Recommended
                  </Badge>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{plan.desc}</p>
                </div>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-foreground font-mono">
                    Rs. {plan.price.toLocaleString()}
                  </span>
                  <span className="text-sm text-muted-foreground">/{yearly ? "year" : "mo"}</span>
                  {plan.subtext && (
                    <p className="text-xs text-muted-foreground mt-1">{plan.subtext}</p>
                  )}
                </div>

                <div className="flex flex-col gap-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2.5">
                      <div className="h-5 w-5 shrink-0 rounded-full bg-primary/10 flex items-center justify-center">
                        <Check className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {plan.extraUsage && plan.extraUsage.items.length > 0 && (
                  <>
                    <div className="border-t border-border/30 my-4"></div>
                    <div className="flex flex-col gap-2 mb-8">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        {plan.extraUsage.title}
                      </p>
                      {plan.extraUsage.items.map((usage) => (
                        <div key={usage} className="flex items-center gap-2.5">
                          <span className="text-sm text-muted-foreground">{usage}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                <Button
                  onClick={onDemoClick}
                  className={`rounded-xl h-12 text-base ${
                    plan.recommended
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-secondary text-foreground hover:bg-secondary/80 border border-border"
                  }`}
                >
                  Get Started
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center text-xs text-muted-foreground mt-8"
        >
          Official Meta API integration available on request. All prices in PKR.
        </motion.p>
      </div>
    </section>
  );
}
