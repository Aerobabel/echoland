import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Features = () => {
  const features = [
    {
      title: "Photorealistic Avatars",
      description: "Our skilled artisans craft avatars that capture every detail of your appearance with stunning accuracy.",
      icon: "👤"
    },
    {
      title: "Voice Synthesis",
      description: "Advanced voice modeling that perfectly replicates your speaking patterns, tone, and personality.",
      icon: "🎙️"
    },
    {
      title: "Behavioral Training",
      description: "Your avatar learns your mannerisms, expressions, and unique communication style.",
      icon: "🧠"
    },
    {
      title: "Real-time Interaction",
      description: "Engage with your avatar in real-time conversations with natural responses and reactions.",
      icon: "⚡"
    },
    {
      title: "Custom Scenarios",
      description: "Train your avatar for specific use cases - from business meetings to personal assistance.",
      icon: "🎯"
    },
    {
      title: "Secure & Private",
      description: "Your data and digital identity are protected with enterprise-grade security measures.",
      icon: "🔒"
    }
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Revolutionary Features</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the next generation of digital avatars with cutting-edge technology and human craftsmanship
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="glass-card hover:border-neon-purple/30 transition-all duration-300 hover:scale-105 group"
            >
              <CardHeader className="text-center">
                <div className="text-4xl mb-4 group-hover:animate-bounce">
                  {feature.icon}
                </div>
                <CardTitle className="text-xl text-neon-blue">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;