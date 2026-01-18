"use client";

import { motion } from "framer-motion";
import { Cpu, Globe, ArrowRight } from "lucide-react";
import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
    return (
        <section id="projects" className="mb-32">
            <div className="mb-16 flex items-center gap-4">
                <h2 className="text-4xl font-display font-bold tracking-tighter">
                    Proprietary Artifacts
                </h2>
                <div className="h-[2px] flex-grow bg-gradient-to-r from-primary/50 to-transparent" />
            </div>

            <div className="grid md:grid-cols-2 gap-10">
                {[
                    {
                        title: "Mindlee",
                        category: "AI Intelligence Platform",
                        desc: "Enterprise-grade intelligence system powered by LangChain. Automated scraping and synthesis of market data into actionable AI reports.",
                        icon: Cpu,
                        color: "text-purple-400",
                        url: "https://mindlee.net/",
                    },
                    {
                        title: "Sahayak",
                        category: "Service Marketplace",
                        desc: "High-performance service ecosystem. Integrated real-time booking, full-stack dashboard, and cross-platform mobile experiences.",
                        icon: Globe,
                        color: "text-blue-400",
                        url: "https://sahayakonline.com/",
                    },
                ].map((p, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <Card className="group h-full border-border/40 bg-secondary/10 hover:bg-secondary/20 transition-all p-4 relative overflow-hidden">
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
                            <CardHeader className="p-8 pb-4 relative z-10">
                                <p.icon className={cn("h-10 w-10 mb-6", p.color)} />
                                <Badge variant="outline" className="w-fit mb-4 border-primary/20">
                                    {p.category}
                                </Badge>
                                <CardTitle className="text-3xl mb-4">{p.title}</CardTitle>
                                <CardDescription className="text-lg leading-relaxed text-muted-foreground">
                                    {p.desc}
                                </CardDescription>
                            </CardHeader>
                            <CardFooter className="p-8 pt-0 relative z-10">
                                <Button
                                    variant="link"
                                    className="px-0 text-primary group-hover:gap-3 transition-all"
                                    asChild
                                >
                                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                                        Visit Protocol <ArrowRight className="ml-2 h-4 w-4" />
                                    </a>
                                </Button>
                            </CardFooter>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
