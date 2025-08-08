import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-cyber opacity-5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent)]"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="float-animation">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Ready to Create Your <span className="gradient-text">Digital Twin?</span>
          </h2>
        </div>
        
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          Join the future of human-machine interaction. Let our expert craftsmen bring your digital avatar to life.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          <Button variant="hero" size="xl" className="min-w-56 pulse-glow">
            Start Your Journey
          </Button>
          <Button variant="cyber" size="xl" className="min-w-56">
            Schedule Consultation
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div className="glass-card p-6 rounded-xl text-center">
            <div className="text-2xl font-bold text-neon-orange mb-2">48 Hours</div>
            <div className="text-muted-foreground">Average Response Time</div>
          </div>
          <div className="glass-card p-6 rounded-xl text-center">
            <div className="text-2xl font-bold text-neon-pink mb-2">Expert Team</div>
            <div className="text-muted-foreground">Human-Crafted Quality</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;