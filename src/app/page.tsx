import { Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatWidget } from "@/components/ChatWidget";
import { HeroSection } from "@/components/sections/HeroSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/10 selection:text-primary overflow-x-hidden">
      {/* Wizard Ambience - Global Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] opacity-20 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] opacity-20 animate-pulse [animation-delay:2s]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 z-[100] w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-14 flex items-center justify-between">
          <div className="font-display font-bold text-lg tracking-tight flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-primary animate-pulse" />
            <span>
              Muhammad<span className="opacity-50">.wizard</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Button
              size="sm"
              asChild
              className="rounded-full shadow-lg shadow-primary/20"
            >
              <a href="https://wa.me/923241067371">Summon Wizard</a>
            </Button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6 pt-24 pb-20 relative z-10">
        {/* Hook Phrase */}
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">
            Stop Building Websites. Start Building Empires.
          </span>
        </div>

        <HeroSection />
        <TechStackSection />
        <ProjectsSection />
        <PricingSection />
        <ContactSection />
      </main>

      <footer className="py-12 border-t border-border/40 bg-secondary/10 relative z-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-muted-foreground">
          <p>© 2026 Muhammad Tayyab. AI & Web Sorcery.</p>
          <div className="flex gap-8">
            <a
              href="mailto:muhammadtayyab0904@gmail.com"
              className="hover:text-primary transition-colors font-bold"
            >
              muhammadtayyab0904@gmail.com
            </a>
            <a
              href="https://wa.me/923241067371"
              className="hover:text-primary transition-colors font-bold"
            >
              +92 324 1067371
            </a>
          </div>
        </div>
      </footer>

      <ChatWidget />
    </div>
  );
}
