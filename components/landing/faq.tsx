"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Does the bot support Urdu?",
    a: "Yes. Tastiq Ai is built to understand and reply in both Urdu and English. Customers can type in Roman Urdu, Urdu script, English, or any mix - the bot handles it all naturally.",
  },
  {
    q: "How do I update my restaurant menu?",
    a: "You can update your menu anytime through the dashboard. Changes are reflected in the AI's knowledge within minutes. We also offer assisted onboarding to set up your initial menu.",
  },
  {
    q: "Can I use this for multiple branches?",
    a: "Absolutely. The Growth plan supports up to 3 WhatsApp numbers with separate dashboards for each branch. Need more? We can create a custom plan for larger operations.",
  },
  {
    q: "Is this the official WhatsApp Business API?",
    a: "By default, Tastiq Ai works with WhatsApp Web integration for quick setup. Official Meta Business API integration is available on request for businesses that need verified sender IDs and higher throughput. We'll guide you through the process.",
  },
  {
    q: "How secure is my data?",
    a: "All order data is encrypted in transit and at rest. We use secure cloud infrastructure and follow industry best practices. Your customer data stays private and is never shared with third parties.",
  },
  {
    q: "How fast can I get started?",
    a: "Most restaurants are live within 24 hours. We handle the setup, menu configuration, and bot training. You just provide your menu and WhatsApp number.",
  },
];

export function FAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} id="faq" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">
            Frequently asked questions
          </h2>
          <p className="text-muted-foreground mt-3">
            Everything you need to know before getting started.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="flex flex-col gap-2">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border border-border/50 rounded-2xl px-6 bg-card data-[state=open]:border-primary/20 transition-colors duration-300"
              >
                <AccordionTrigger className="text-foreground text-sm lg:text-base hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
