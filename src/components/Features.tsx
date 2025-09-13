import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Brain, 
  Layers3, 
  Sliders, 
  MousePointer2, 
  Palette, 
  Download,
  Home,
  Calculator
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Prompt-to-Design",
    description: "Convert natural language descriptions into detailed 3D architectural models instantly."
  },
  {
    icon: Sliders,
    title: "Land Ratio Controls",
    description: "Adjust built-up area, garden, pool, and parking percentages with intuitive sliders."
  },
  {
    icon: MousePointer2,
    title: "Drag & Drop Editor",
    description: "Move, resize, and rotate elements in real-time with simple mouse interactions."
  },
  {
    icon: Palette,
    title: "Style Library",
    description: "Choose from hundreds of pre-built styles for walls, pools, balconies, and materials."
  },
  {
    icon: Layers3,
    title: "3D Visualization",
    description: "Interactive 3D viewport with real-time rendering and multiple viewing angles."
  },
  {
    icon: Download,
    title: "Export Options",
    description: "Download blueprints as PDF, 3D models as glTF/OBJ, or high-resolution renders."
  },
  {
    icon: Home,
    title: "Interior Design",
    description: "Extend to furniture placement, material palettes, and lighting concepts."
  },
  {
    icon: Calculator,
    title: "Smart Calculations",
    description: "Automatic space optimization and dimension calculations for optimal layouts."
  }
];

const Features = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-architectural-navy mb-4">
            Powerful Features for Perfect Designs
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to create stunning 3D house designs, from initial concept to final blueprint.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-glow transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-lg text-architectural-navy">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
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