"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactSection() {
    return (
        <>
            <section id="contact" className="mb-32">
                <div className="max-w-4xl mx-auto">
                    <Card className="p-8 md:p-12 border-primary/20 bg-secondary/10 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-display font-bold mb-4">
                                Summon the Magic
                            </h2>
                            <p className="text-muted-foreground">
                                Direct path:{" "}
                                <span className="text-primary font-bold">
                                    muhammadtayyab0904@gmail.com
                                </span>
                            </p>
                        </div>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold">Name</label>
                                    <Input
                                        placeholder="Gandalf..."
                                        className="bg-background/50 border-border/50"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold">Email</label>
                                    <Input
                                        type="email"
                                        placeholder="gandalf@wizard.com"
                                        className="bg-background/50 border-border/50"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Your Quest</label>
                                <Textarea
                                    placeholder="I need an AI Agent to..."
                                    className="min-h-[150px] bg-background/50 border-border/50"
                                />
                            </div>
                            <Button className="w-full h-14 rounded-full text-lg shadow-xl shadow-primary/10 group">
                                Cast Spell{" "}
                                <Zap className="ml-2 w-5 h-5 group-hover:scale-125 transition-all" />
                            </Button>
                        </form>
                    </Card>
                </div>
            </section>

            {/* Final CTA */}
            <motion.section
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-center"
            >
                <div className="py-20 px-8 rounded-[3rem] bg-secondary/30 border border-primary/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full" />
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 relative z-10 tracking-tighter">
                        Need a High-Conversion Portfolio?
                    </h2>
                    <p className="mb-10 text-muted-foreground max-w-xl mx-auto text-lg relative z-10">
                        I build concise, performant sites for engineers and agencies. Let's
                        discuss your magic.
                    </p>
                    <Button
                        size="lg"
                        className="rounded-full px-12 h-16 text-xl relative z-10 shadow-2xl shadow-primary/30"
                        asChild
                    >
                        <a href="https://wa.me/923241067371">Message on WhatsApp</a>
                    </Button>
                </div>
            </motion.section>
        </>
    );
}
