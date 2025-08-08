const Process = () => {
  const steps = [
    {
      step: "01",
      title: "Consultation",
      description: "Share your vision and requirements with our expert team during a detailed consultation session."
    },
    {
      step: "02", 
      title: "Data Capture",
      description: "Our specialists capture high-quality visual and audio data to create your unique avatar foundation."
    },
    {
      step: "03",
      title: "Manual Crafting",
      description: "Skilled artisans manually sculpt and refine your avatar using advanced 3D modeling techniques."
    },
    {
      step: "04",
      title: "Voice Training",
      description: "Your avatar learns to speak with your voice through intensive training with voice synthesis experts."
    },
    {
      step: "05",
      title: "Behavioral Modeling",
      description: "Psychology specialists program your unique mannerisms and communication patterns."
    },
    {
      step: "06",
      title: "Final Delivery",
      description: "Receive your fully-trained avatar ready for deployment in your chosen applications."
    }
  ];

  return (
    <section className="py-24 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Our Process</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From conception to completion, every avatar is meticulously crafted by human experts
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="glass-card p-8 rounded-xl hover:border-neon-cyan/30 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-cyber opacity-10 rounded-full -translate-y-10 translate-x-10"></div>
              
              <div className="relative z-10">
                <div className="text-6xl font-bold text-neon-cyan/30 mb-4">
                  {step.step}
                </div>
                
                <h3 className="text-xl font-semibold text-neon-cyan mb-4 group-hover:text-neon-purple transition-colors">
                  {step.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
              
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-cyber transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;