import { Button } from "@/components/ui/button";
import { Sparkles, Rocket, Target, TrendingUp } from "lucide-react";

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero = ({ onGetStarted }: HeroProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-[var(--gradient-subtle)]" />
      
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />
      
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">AI-Powered Startup Intelligence</span>
        </div>
        
        {/* Main heading */}
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight">
          <span className="bg-clip-text text-transparent bg-[var(--gradient-primary)]">
            Build Your Startup
          </span>
          <br />
          <span className="text-foreground">With AI Guidance</span>
        </h1>
        
        {/* Subheading */}
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          From ideation to launch, get expert AI advice on every aspect of building your startup. 
          Market research, business planning, product strategy, and more.
        </p>
        
        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8">
          {[
            { icon: Sparkles, label: "Ideation" },
            { icon: Target, label: "Market Research" },
            { icon: TrendingUp, label: "Business Planning" },
            { icon: Rocket, label: "Product Strategy" },
          ].map((item, i) => (
            <div
              key={i}
              className="group p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[var(--shadow-glow)]"
            >
              <item.icon className="w-6 h-6 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium text-foreground">{item.label}</p>
            </div>
          ))}
        </div>
        
        {/* CTA */}
        <div className="pt-8">
          <Button
            size="lg"
            onClick={onGetStarted}
            className="text-lg px-8 py-6 bg-[var(--gradient-primary)] hover:shadow-[var(--shadow-glow)] transition-all duration-300 border-0"
          >
            Start Building Now
            <Rocket className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};
