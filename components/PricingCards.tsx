"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Check, Star, Sparkles } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const plans = [
  {
    name: "Early Bird",
    subtitle: "First Batch Only – Very Limited",
    price: "219",
    description: "Secure your spot in the inaugural cohort",
    features: [
      "8-week intensive bootcamp",
      "All course materials & resources",
      "Access to private community",
      "Weekly live sessions",
      "Build 8 real projects",
      "Certificate of completion",
    ],
    popular: false,
    gradient: "from-neon-red to-neon-blue",
  },
  {
    name: "Regular",
    subtitle: "Standard Access",
    price: "269",
    description: "Full access to all bootcamp features",
    features: [
      "Everything in Early Bird",
      "Priority support",
      "Extended project feedback",
      "Career guidance session",
      "LinkedIn profile review",
      "Job referral network",
    ],
    popular: true,
    gradient: "from-neon-blue to-neon-green",
  },
  {
    name: "Premium",
    subtitle: "1:1 Mentorship",
    price: "319",
    description: "Maximum support for rapid growth",
    features: [
      "Everything in Regular",
      "1:1 portfolio review",
      "Custom OpenClaw skill development",
      "Weekly 1:1 calls",
      "Personalized career roadmap",
      "Lifetime community access",
    ],
    popular: false,
    gradient: "from-neon-green to-neon-red",
  },
];

export default function PricingCards() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pricing-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 60,
        duration: 0.8,
        stagger: 0.2,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
      {plans.map((plan, index) => (
        <motion.div
          key={plan.name}
          className={`pricing-card relative ${plan.popular ? "md:-mt-4" : ""}`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15 }}
        >
          {/* Popular badge */}
          {plan.popular && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
              <div className="flex items-center gap-1 px-4 py-1.5 rounded-full bg-gradient-to-r from-neon-blue to-neon-green text-white text-sm font-medium">
                <Star className="w-4 h-4" />
                Most Popular
              </div>
            </div>
          )}

          <div
            className={`relative h-full glass-card rounded-2xl p-8 ${
              plan.popular ? "border-neon-blue" : ""
            }`}
          >
            {/* Glow effect */}
            {plan.popular && (
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-green/20 pointer-events-none" />
            )}

            <div className="relative z-10">
              {/* Header */}
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-gray-400">{plan.subtitle}</p>
              </div>

              {/* Price */}
              <div className="text-center mb-6">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold gradient-text">${plan.price}</span>
                  <span className="text-gray-500">CAD</span>
                </div>
                <p className="text-sm text-gray-400 mt-2">{plan.description}</p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-neon-green shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-4 rounded-full font-semibold transition-all ${
                  plan.popular
                    ? `bg-gradient-to-r ${plan.gradient} text-white hover:scale-105`
                    : "glass border border-gray-600 text-gray-300 hover:border-neon-blue hover:text-neon-blue"
                }`}
              >
                {plan.name === "Early Bird" ? "Secure Early Bird Spot" : "Get Started"}
              </button>

              {/* Guarantee */}
              <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-500">
                <Sparkles className="w-3 h-3" />
                7-day money-back guarantee
              </div>
            </div>

            {/* Corner accents */}
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${plan.gradient} opacity-10 rounded-tr-2xl rounded-bl-3xl`} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
