"use client";

import { motion } from "framer-motion";
import { Cpu, Layers, Database, Smartphone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const techStack = [
    {
        category: "AI & Intelligence",
        icon: Cpu,
        items: [
            "LangChain & Auto-GPT",
            "OpenAI & LLM Fine-tuning",
            "n8n & Zapier Automation",
            "Vector DBs (Pinecone)",
        ],
        color: "text-purple-400",
    },
    {
        category: "Frontend Architecture",
        icon: Layers,
        items: [
            "Next.js 14+ (App Router)",
            "React & TypeScript",
            "Tailwind CSS",
            "Framer Motion Animations",
        ],
        color: "text-blue-400",
    },
    {
        category: "Backend & Systems",
        icon: Database,
        items: [
            "Node.js & Python",
            "PostgreSQL & MongoDB",
            "Docker & Kubernetes",
            "AWS/Vercel Deployment",
        ],
        color: "text-emerald-400",
    },
    {
        category: "Mobile Solutions",
        icon: Smartphone,
        items: [
            "Flutter (iOS/Android)",
            "React Native",
            "Firebase Integration",
            "App Store Deployment",
        ],
        color: "text-cyan-400",
    },
];

export function TechStackSection() {
    return (
        <section className="mb-32">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
                {techStack.map((stack, i) => (
                    <Card
                        key={i}
                        className="bg-secondary/20 border-border/40 hover:border-primary/30 transition-all group relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                        <CardHeader className="relative z-10">
                            <stack.icon className={cn("h-6 w-6 mb-4", stack.color)} />
                            <CardTitle className="text-lg">{stack.category}</CardTitle>
                        </CardHeader>
                        <CardContent className="relative z-10">
                            <ul className="space-y-2">
                                {stack.items.map((item, j) => (
                                    <li
                                        key={j}
                                        className="text-sm text-muted-foreground flex items-center gap-2"
                                    >
                                        <div className="w-1 h-1 rounded-full bg-primary" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                ))}
            </motion.div>
        </section>
    );
}
