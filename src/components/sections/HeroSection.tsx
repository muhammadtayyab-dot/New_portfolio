"use client";

import { motion, Variants } from "framer-motion";
import { Sparkles, Zap, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import muhammadPhoto from "@/assets/pfp.jpeg";
import Image from "next/image";

const containerVars: Variants = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVars: Variants = {
    initial: { opacity: 0, y: 20 },
    animate: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
};

export function HeroSection() {
    return (
        <section className="mb-32">
            <div className="grid lg:grid-cols-[1fr_450px] gap-16 items-center">
                <motion.div
                    variants={containerVars}
                    initial="initial"
                    animate="animate"
                >
                    <motion.div variants={itemVars}>
                        <Badge
                            variant="secondary"
                            className="mb-6 px-3 py-1 bg-primary/10 text-primary border-primary/20"
                        >
                            <Sparkles className="w-3 h-3 mr-2" /> AI Sorcery & Digital Gold
                        </Badge>
                    </motion.div>
                    <motion.h1
                        variants={itemVars}
                        className="text-6xl md:text-8xl font-display font-bold tracking-tighter mb-8 text-balance leading-[0.9]"
                    >
                        Turning Logic <br />
                        <span className="text-primary italic">Into Magic.</span>
                    </motion.h1>
                    <motion.p
                        variants={itemVars}
                        className="text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed"
                    >
                        I don't just write code; I weave autonomous intelligence into the
                        fabric of your business. Professional AI agents and systems designed
                        for dominance.
                    </motion.p>
                    <motion.div variants={itemVars} className="flex flex-wrap gap-4">
                        <Button
                            size="lg"
                            className="rounded-full px-10 h-14 text-lg shadow-xl shadow-primary/20 group hover:shadow-primary/40 transition-all duration-300"
                            asChild
                        >
                            <a href="#projects">
                                View My Spells{" "}
                                <Zap className="ml-2 w-5 h-5 group-hover:fill-current transition-all" />
                            </a>
                        </Button>
                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                size="icon"
                                className="rounded-full w-14 h-14 hover:bg-primary/5 transition-colors"
                                asChild
                            >
                                <a href="mailto:muhammadtayyab0904@gmail.com" title="Email">
                                    <Mail className="h-6 w-6 text-primary" />
                                </a>
                            </Button>
                            <Button
                                variant="outline"
                                size="icon"
                                className="rounded-full w-14 h-14 hover:bg-primary/5 transition-colors"
                                asChild
                            >
                                <a href="https://wa.me/923241067371" title="WhatsApp">
                                    <Phone className="h-6 w-6 text-primary" />
                                </a>
                            </Button>
                        </div>
                    </motion.div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="relative group"
                >
                    <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full animate-pulse group-hover:bg-primary/30 transition-all duration-500" />
                    <div className="relative aspect-[4/5] w-full rounded-[2.5rem] overflow-hidden border border-primary/20 bg-secondary shadow-2xl select-none">
                        <Image
                            src={muhammadPhoto}
                            alt="Muhammad"
                            fill
                            className="object-cover object-center scale-105 hover:scale-110 transition-transform duration-700 pointer-events-none drag-none"
                            onContextMenu={(e) => e.preventDefault()}
                            onDragStart={(e) => e.preventDefault()}
                        />
                    </div>
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -bottom-6 -right-6 bg-background p-6 rounded-2xl border border-primary/30 shadow-2xl flex items-center gap-4 backdrop-blur-md"
                    >
                        <div className="w-3 h-3 rounded-full bg-primary animate-ping" />
                        <span className="text-sm font-bold tracking-tight">
                            WIZARD ONLINE
                        </span>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
