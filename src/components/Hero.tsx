import React, { useState, useEffect } from 'react';
import Spline from '@splinetool/react-spline';
import { Button } from "@/components/ui/button";

const Hero = () => {
  // Render Spline only on client to avoid SSR issues
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Spline 3D background (client-only), pushed left */}
      {isClient && (
        <Spline
          scene="https://prod.spline.design/rjo6MrHTSoYgGzDz/scene.splinecode"
          className="absolute top-0 left-0 w-[125%] h-full z-0 pointer-events-auto"
        />
      )}

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-background/20 backdrop-blur-[3px] z-10 pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-20 text-center max-w-4xl mx-auto px-6">
        <div className="float-animation">
          <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
            <span className="gradient-text">AVASTATE</span>
          </h1>
        </div>
        
        <p className="text-xl md:text-2xl text-foreground/90 mb-4 font-light">
          Digitalizing Human and Machine Interaction
        </p>
        
        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          Build and train avatars that look and speak like you. Our expert team manually crafts digital beings that revolutionize how humans connect with technology.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button variant="hero" size="xl" className="min-w-48">
            Create Your Avatar
          </Button>
          <Button variant="cyber" size="xl" className="min-w-48">
            Learn More
          </Button>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="glass-card p-6 rounded-xl">
            <div className="text-3xl font-bold gradient-text mb-2">100%</div>
            <div className="text-muted-foreground">Human-Crafted</div>
          </div>
          <div className="glass-card p-6 rounded-xl">
            <div className="text-3xl font-bold gradient-text mb-2">24/7</div>
            <div className="text-muted-foreground">Avatar Training</div>
          </div>
          <div className="glass-card p-6 rounded-xl">
            <div className="text-3xl font-bold gradient-text mb-2">∞</div>
            <div className="text-muted-foreground">Possibilities</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
