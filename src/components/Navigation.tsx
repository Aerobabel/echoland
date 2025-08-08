import { Button } from "@/components/ui/button";

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">
            <span className="gradient-text">AVASTATE</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="AuthPage" className="text-foreground/80 hover:text-neon-blue transition-colors">
              Features
            </a>
            <a href="#process" className="text-foreground/80 hover:text-neon-blue transition-colors">
              Process
            </a>
            <a href="#about" className="text-foreground/80 hover:text-neon-blue transition-colors">
              About
            </a>
            <a href="#contact" className="text-foreground/80 hover:text-neon-blue transition-colors">
              Contact
            </a>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" className="text-foreground/80 hover:text-neon-blue">
              Sign In
            </Button>
            <Button variant="neon" size="sm">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;