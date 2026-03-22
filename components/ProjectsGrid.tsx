"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { MessageSquare, Bot, Eye, Globe, Code, Database, Smartphone, Zap } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    title: "Private Nepali Chatbot",
    description: "RAG-powered local chatbot trained on Nepali data with Ollama",
    icon: MessageSquare,
    gradient: "from-neon-red to-pink-500",
  },
  {
    title: "OpenClaw Freelance Agent",
    description: "Autonomous agent that finds and manages freelance gigs 24/7",
    icon: Bot,
    gradient: "from-neon-blue to-cyan-500",
  },
  {
    title: "Smart Vision App",
    description: "Computer vision app for Nepali license plate detection",
    icon: Eye,
    gradient: "from-neon-green to-emerald-500",
  },
  {
    title: "Deployed AI Web App",
    description: "Full-stack FastAPI + React deployment on VPS",
    icon: Globe,
    gradient: "from-purple-500 to-neon-red",
  },
  {
    title: "AI API Gateway",
    description: "Multi-provider AI routing with rate limiting",
    icon: Code,
    gradient: "from-neon-blue to-blue-600",
  },
  {
    title: "Local RAG System",
    description: "Private document Q&A using embedding models",
    icon: Database,
    gradient: "from-neon-green to-teal-500",
  },
  {
    title: "WhatsApp AI Assistant",
    description: "OpenClaw-powered WhatsApp business bot",
    icon: Smartphone,
    gradient: "from-green-500 to-neon-green",
  },
  {
    title: "AI Automation Suite",
    description: "Complete automation toolkit for business workflows",
    icon: Zap,
    gradient: "from-yellow-500 to-neon-red",
  },
];

export default function ProjectsGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 50,
        duration: 0.6,
        stagger: 0.1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {projects.map((project, index) => (
        <motion.div
          key={project.title}
          className="project-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <div
            className={`relative h-full glass-card rounded-xl p-6 cursor-pointer transition-all duration-500 ${
              hoveredIndex === index ? "scale-105" : ""
            }`}
            style={{
              transform: hoveredIndex === index ? "perspective(1000px) rotateX(5deg) rotateY(-5deg)" : "none",
            }}
          >
            {/* Gradient background on hover */}
            <div
              className={`absolute inset-0 rounded-xl bg-gradient-to-br ${project.gradient} opacity-0 transition-opacity duration-300 ${
                hoveredIndex === index ? "opacity-10" : ""
              }`}
            />

            <div className="relative z-10">
              <div
                className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center mb-4`}
              >
                <project.icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{project.description}</p>
            </div>

            {/* Corner accent */}
            <div
              className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl ${project.gradient} opacity-20 rounded-tr-xl rounded-bl-xl`}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
