import { Button } from "@/components/ui/button";
import { ArrowRight, Info } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-architecture.jpg";
import logoIcon from "@/assets/logo-full.png";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="container mx-auto px-4 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="flex items-center space-x-3">
              <img src={logoIcon} alt="ImmersiSpace" className="w-12 h-12" />
              <h1 className="text-3xl font-bold text-architectural-navy">
                ImmersiSpace
              </h1>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-5xl lg:text-6xl font-bold text-architectural-navy leading-tight">
                Transform Your
                <span className="bg-gradient-primary bg-clip-text text-transparent"> Dream Home </span>
                into Reality
              </h2>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                AI-powered 3D house design platform that converts your imagination into 
                accurate, interactive architectural visualizations. No CAD skills required.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  variant="hero" 
                  size="lg" 
                  className="group w-full sm:w-auto"
                  onClick={() => navigate('/design')}
                >
                  Start Designing
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  variant="architectural-outline" 
                  size="lg" 
                  className="group w-full sm:w-auto"
                  onClick={() => navigate('/about')}
                >
                  <Info className="w-5 h-5" />
                  More Info
                </Button>
              </div>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div>
                <div className="text-2xl font-bold text-architectural-blue">10K+</div>
                <div className="text-sm text-muted-foreground">Designs Created</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-architectural-blue">500+</div>
                <div className="text-sm text-muted-foreground">Style Templates</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-architectural-blue">99%</div>
                <div className="text-sm text-muted-foreground">Accuracy Rate</div>
              </div>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-architectural">
              <img 
                src={heroImage} 
                alt="3D House Design Visualization" 
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-primary opacity-10"></div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 bg-white rounded-xl p-4 shadow-lg">
              <div className="text-sm font-semibold text-architectural-navy">AI Powered</div>
              <div className="text-xs text-muted-foreground">Smart Design Generation</div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-lg">
              <div className="text-sm font-semibold text-architectural-navy">3D Interactive</div>
              <div className="text-xs text-muted-foreground">Real-time Visualization</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;