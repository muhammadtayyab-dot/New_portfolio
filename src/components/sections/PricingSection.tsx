"use client";

import { CheckCircle2, ShieldCheck, Star as StarIcon } from "lucide-react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function PricingSection() {
    return (
        <section id="rates" className="mb-32">
            <div className="grid lg:grid-cols-[400px_1fr] gap-16 items-start">
                <div className="sticky top-24">
                    <h2 className="text-4xl font-display font-bold mb-6 tracking-tighter">
                        Pricing & Rituals
                    </h2>
                    <p className="text-muted-foreground mb-8 text-lg">
                        Transparent milestone-based engagement models for startups and growing
                        teams.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-xl border border-primary/10">
                            <ShieldCheck className="h-5 w-5 text-primary mt-1" />
                            <div>
                                <h4 className="font-semibold text-sm">Wizard's Oath</h4>
                                <p className="text-xs text-muted-foreground">
                                    Absolute clarity in scope & execution.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                    {[
                        {
                            name: "Hourly Consulting",
                            price: "$40–60",
                            unit: "/hr",
                            features: [
                                "Consulting & Debugging",
                                "Small Feature Tasks",
                                "Technical Support",
                            ],
                        },
                        {
                            name: "Monthly Retainer",
                            price: "$800–3k",
                            unit: "/mo",
                            features: [
                                "20–80 hours/month",
                                "Priority Response",
                                "Continuous AI Support",
                            ],
                            highlight: true,
                        },
                        {
                            name: "Fixed Milestone",
                            price: "Custom",
                            unit: " Quote",
                            features: [
                                "33% Start / Prototype",
                                "Live Deployment",
                                "14-day Bug-fix Period",
                            ],
                        },
                    ].map((p, i) => (
                        <Card
                            key={i}
                            className={cn(
                                "border-border/40 relative overflow-hidden",
                                p.highlight
                                    ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/20"
                                    : "bg-secondary/10"
                            )}
                        >
                            {p.highlight && (
                                <div className="absolute top-0 right-0 p-2">
                                    <StarIcon className="w-5 h-5 fill-current" />
                                </div>
                            )}
                            <CardHeader>
                                <CardTitle className="text-xl">{p.name}</CardTitle>
                                <div className="text-3xl font-bold mt-2">
                                    {p.price}
                                    <span className="text-sm font-normal opacity-70">
                                        {p.unit}
                                    </span>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3 text-sm opacity-80">
                                    {p.features.map((f, j) => (
                                        <li key={j} className="flex items-center gap-2">
                                            <CheckCircle2 className="h-4 w-4" /> {f}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
