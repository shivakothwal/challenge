import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  Zap, 
  Palette, 
  Download, 
  Users, 
  Building, 
  Smartphone,
  DollarSign,
  Shield
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";

const About = () => {
  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Prompt-to-Design Conversion",
      description: "Converts text + inputs into complete compound design instantly."
    },
    {
      icon: <Building className="w-6 h-6" />,
      title: "Land Ratio Controls",
      description: "Sliders for built-up, garden, pool, and parking percentages."
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Drag-and-Drop 3D Editor",
      description: "Adjust dimensions in real-time with interactive controls."
    },
    {
      icon: <Download className="w-6 h-6" />,
      title: "Export Options",
      description: "PDF blueprint, 3D files, or high-resolution renders."
    }
  ];

  const capabilities = [
    "Blueprint (2D floor plan) – dimensioned layouts and space allocations",
    "Interactive 3D Model – real-time visualization with drag, drop, resize, and rotate controls",
    "Design Style Options – click on walls, pools, or lawns to instantly apply prebuilt styles",
    "Interior Concepts – generate suggested furniture, material palettes, and lighting",
    "Export & Share – output as PDF blueprint, 3D glTF/OBJ file, or high-resolution renders"
  ];

  const futureFeatures = [
    { icon: <Smartphone className="w-5 h-5" />, text: "AR/VR Integration" },
    { icon: <Users className="w-5 h-5" />, text: "Collaborative Design Mode" },
    { icon: <DollarSign className="w-5 h-5" />, text: "Smart Cost Estimator" },
    { icon: <Shield className="w-5 h-5" />, text: "Regulation Compliance Check" }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">About ImmersiSpace</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-architectural-navy mb-6">
              AI-Powered 3D House & Compound Design Platform
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              ImmersiSpace is an innovative AI-driven platform that empowers individuals to 
              convert their imagination into accurate, interactive architectural designs.
            </p>
          </div>

          {/* Problem & Solution */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <Card className="shadow-architectural">
              <CardHeader>
                <CardTitle className="text-architectural-navy">The Problem</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Today, there's a constant gap between what people dream and what gets built. 
                  Traditional tools are complex, architects may misinterpret requirements, and 
                  civil engineers rely on predefined methods instead of pure imagination.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-architectural">
              <CardHeader>
                <CardTitle className="text-architectural-navy">Our Solution</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  ImmersiSpace bridges the imagination gap, allowing non-technical users to 
                  visualize and finalize home designs before construction begins. Simply provide 
                  prompts and watch your dream home come to life in 3D.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Platform Capabilities */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-architectural-navy mb-8 text-center">
              What ImmersiSpace Generates
            </h2>
            <div className="grid gap-6">
              {capabilities.map((capability, index) => (
                <Card key={index} className="shadow-architectural">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{capability}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Key Features */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-architectural-navy mb-8 text-center">
              Key Features
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="shadow-architectural group hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-gradient-primary rounded-lg text-white group-hover:scale-105 transition-transform">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-architectural-navy mb-2">{feature.title}</h3>
                        <p className="text-muted-foreground text-sm">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Future Implementations */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-architectural-navy mb-8 text-center">
              Coming Soon
            </h2>
            <Card className="shadow-architectural">
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {futureFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="p-2 bg-architectural-blue/10 rounded-lg text-architectural-blue">
                        {feature.icon}
                      </div>
                      <span className="text-muted-foreground">{feature.text}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Impact Statement */}
          <section className="text-center mb-16">
            <Card className="shadow-architectural max-w-4xl mx-auto">
              <CardContent className="pt-8 pb-8">
                <h2 className="text-2xl font-bold text-architectural-navy mb-4">Our Impact</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  ImmersiSpace democratizes architectural visualization, making it possible for anyone to 
                  design their dream house without CAD skills or expensive software. We reduce miscommunication 
                  with professionals, accelerate planning, and empower users to see exactly what they imagine.
                </p>
                <p className="text-architectural-blue font-semibold mt-4">
                  Transforming dreams into blueprints and interactive 3D spaces.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* CTA */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-architectural-navy mb-4">
              Ready to Design Your Dream Home?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Start creating your perfect house design today with ImmersiSpace.
            </p>
            <Link to="/design">
              <Button variant="hero" size="lg" className="group">
                Start Designing Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;