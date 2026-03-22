"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Code, Brain, Eye, Cloud, Bot, Globe, Server, Database } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const weeks = [
  {
    week: "Week 1-2",
    title: "Advanced Python & Coding Languages for AI Agents",
    description: "Master Python (OOP, async, decorators) and essential web languages (JavaScript basics) — the foundation every future AI engineer needs.",
    icon: Code,
    color: "neon-red",
  },
  {
    week: "Week 3",
    title: "Introduction to Machine Learning",
    description: "From basics to building real models with Scikit-learn and PyTorch — understand how intelligent systems learn.",
    icon: Brain,
    color: "neon-blue",
  },
  {
    week: "Week 4",
    title: "Computer Vision Mastery with OpenCV",
    description: "Full setup and GPU acceleration. Build practical projects like Nepali license plate detection and smart attendance.",
    icon: Eye,
    color: "neon-green",
  },
  {
    week: "Week 5",
    title: "AI APIs, Paid Gateways & Their Real Limitations",
    description: "Explore OpenAI, Anthropic, Gemini and their rate limits, costs, and privacy issues — why smart engineers go beyond them.",
    icon: Cloud,
    color: "neon-red",
  },
  {
    week: "Week 6",
    title: "Ollama Local Models – Requirements, Free Models & Zero-Cost Power",
    description: "Install Ollama, hardware requirements, best free models (Llama 3.1, Gemma, DeepSeek), build private RAG with Nepali data.",
    icon: Server,
    color: "neon-blue",
  },
  {
    week: "Week 7",
    title: "The Viral Future – OpenClaw AI Agent Mastery",
    description: "Install the open-source sensation and build autonomous 24/7 agents that control WhatsApp, email, browser, and more.",
    icon: Bot,
    color: "neon-green",
  },
  {
    week: "Week 8",
    title: "Full-Stack AI Web Development, Backend & VPS/Cloud Deployment",
    description: "FastAPI backend, modern frontend, Docker, cheap VPS (Hostinger $5 template, DigitalOcean, Render) — deploy your agents live.",
    icon: Globe,
    color: "neon-red",
  },
];

const colorClasses: Record<string, string> = {
  "neon-red": "border-neon-red text-neon-red",
  "neon-blue": "border-neon-blue text-neon-blue",
  "neon-green": "border-neon-green text-neon-green",
};

const glowClasses: Record<string, string> = {
  "neon-red": "shadow-neon-red",
  "neon-blue": "shadow-neon-blue",
  "neon-green": "shadow-neon-green",
};

export default function SyllabusTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".week-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        x: -50,
        duration: 0.8,
        stagger: 0.15,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Timeline line */}
      <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-red via-neon-blue to-neon-green" />

      <div className="space-y-12">
        {weeks.map((item, index) => (
          <motion.div
            key={item.week}
            className={`week-card relative flex items-center ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Timeline dot */}
            <div className={`absolute left-8 md:left-1/2 w-4 h-4 rounded-full -translate-x-1/2 ${colorClasses[item.color].split(" ")[0].replace("border", "bg")} ${glowClasses[item.color]} shadow-[0_0_20px_currentColor]`} />

            {/* Content card */}
            <div className={`ml-16 md:ml-0 md:w-[45%] ${index % 2 === 0 ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"}`}>
              <div className={`glass-card rounded-xl p-6 border-l-4 ${colorClasses[item.color]} hover:scale-105 transition-transform duration-300`}>
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${item.color === "neon-red" ? "bg-neon-red/10" : item.color === "neon-blue" ? "bg-neon-blue/10" : "bg-neon-green/10"}`}>
                    <item.icon className={`w-6 h-6 ${colorClasses[item.color].split(" ")[1]}`} />
                  </div>
                  <div>
                    <span className={`text-xs font-medium tracking-wider ${colorClasses[item.color].split(" ")[1]}`}>
                      {item.week}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
