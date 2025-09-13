import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Settings, 
  Download, 
  Save, 
  Undo2, 
  Redo2,
  Eye,
  Grid3x3,
  Home
} from "lucide-react";
import Scene3D from "./Scene3D";
import Blueprint2D from "./Blueprint2D";
import ThemeSelector from "./ThemeSelector";

const DesignInterface = () => {
  const [plotLength, setPlotLength] = useState(60);
  const [plotWidth, setPlotWidth] = useState(40);
  const [builtUpRatio, setBuiltUpRatio] = useState([60]);
  const [gardenRatio, setGardenRatio] = useState([25]);
  const [poolRatio, setPoolRatio] = useState([10]);
  const [parkingRatio, setParkingRatio] = useState([5]);
  const [designPrompt, setDesignPrompt] = useState("Modern 2-storey villa with balcony and swimming pool");
  const [houseStyle, setHouseStyle] = useState(1);
  const [viewMode, setViewMode] = useState<"3d" | "2d">("3d");
  const [isDesignGenerated, setIsDesignGenerated] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState("modern");

  return (
    <section className="py-16 bg-gradient-hero min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-architectural-navy mb-4">
            Design Your Dream Home
          </h2>
          <p className="text-muted-foreground">
            Use our interactive tools to create your perfect house design
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 h-[800px]">
          {/* Left Control Panel */}
          <div className="lg:col-span-4 space-y-6 overflow-y-auto">
            {/* House Style Selection */}
            <Card className="shadow-architectural">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-architectural-navy">
                  <Home className="w-5 h-5" />
                  House Style
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={houseStyle.toString()} onValueChange={(value) => setHouseStyle(parseInt(value))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose house style" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Contemporary Villa</SelectItem>
                    <SelectItem value="2">Minimalist Cube</SelectItem>
                    <SelectItem value="3">L-shaped Modern</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            {/* Plot Dimensions */}
            <Card className="shadow-architectural">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-architectural-navy">
                  <Grid3x3 className="w-5 h-5" />
                  Plot Dimensions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="length">Length (ft)</Label>
                  <Input
                    id="length"
                    type="number"
                    value={plotLength}
                    onChange={(e) => setPlotLength(Number(e.target.value))}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="width">Width (ft)</Label>
                  <Input
                    id="width"
                    type="number"
                    value={plotWidth}
                    onChange={(e) => setPlotWidth(Number(e.target.value))}
                    className="mt-1"
                  />
                </div>
                <div className="text-sm text-muted-foreground">
                  Total Area: {plotLength * plotWidth} sq ft
                </div>
              </CardContent>
            </Card>

            {/* Land Ratios */}
            <Card className="shadow-architectural">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-architectural-navy">
                  <Settings className="w-5 h-5" />
                  Land Usage Ratios
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <Label>Built-up Area</Label>
                    <span className="text-sm text-architectural-blue font-medium">{builtUpRatio[0]}%</span>
                  </div>
                  <Slider
                    value={builtUpRatio}
                    onValueChange={setBuiltUpRatio}
                    max={80}
                    min={20}
                    step={5}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <Label>Garden Area</Label>
                    <span className="text-sm text-architectural-teal font-medium">{gardenRatio[0]}%</span>
                  </div>
                  <Slider
                    value={gardenRatio}
                    onValueChange={setGardenRatio}
                    max={50}
                    min={0}
                    step={5}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <Label>Pool Area</Label>
                    <span className="text-sm text-architectural-blue font-medium">{poolRatio[0]}%</span>
                  </div>
                  <Slider
                    value={poolRatio}
                    onValueChange={setPoolRatio}
                    max={20}
                    min={0}
                    step={2}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <Label>Parking Area</Label>
                    <span className="text-sm text-muted-foreground font-medium">{parkingRatio[0]}%</span>
                  </div>
                  <Slider
                    value={parkingRatio}
                    onValueChange={setParkingRatio}
                    max={15}
                    min={0}
                    step={2}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>

            {/* AI Prompt */}
            <Card className="shadow-architectural">
              <CardHeader>
                <CardTitle className="text-architectural-navy">AI Design Prompt</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Describe your dream house..."
                  value={designPrompt}
                  onChange={(e) => setDesignPrompt(e.target.value)}
                  className="min-h-[100px]"
                />
                
                {/* Quick Prompt Tags */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Quick Add Features:</Label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: "Swimming Pool", text: "with an elegant swimming pool featuring blue tiles and surrounding deck area" },
                      { label: "Garden", text: "with lush green garden spaces including lawn areas and landscaping" },
                      { label: "Balcony", text: "with spacious balconies offering outdoor relaxation spaces" },
                      { label: "Parking", text: "with covered parking area for 2-3 vehicles" },
                      { label: "Modern Style", text: "designed in contemporary modern architectural style" },
                      { label: "Traditional", text: "featuring traditional architectural elements and classic design" }
                    ].map((tag) => (
                      <Button
                        key={tag.label}
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const newText = designPrompt + (designPrompt ? " " : "") + tag.text;
                          setDesignPrompt(newText);
                        }}
                        className="text-xs"
                      >
                        + {tag.label}
                      </Button>
                    ))}
                  </div>
                </div>
                
                <Button 
                  variant="hero" 
                  className="w-full"
                  onClick={() => setIsDesignGenerated(true)}
                >
                  Generate Design
                </Button>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card className="shadow-architectural">
              <CardContent className="pt-6">
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="architectural-outline" size="sm">
                    <Undo2 className="w-4 h-4" />
                  </Button>
                  <Button variant="architectural-outline" size="sm">
                    <Redo2 className="w-4 h-4" />
                  </Button>
                  <Button variant="architectural-outline" size="sm">
                    <Save className="w-4 h-4" />
                  </Button>
                  <Button variant="architectural-outline" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right 3D Viewport */}
          <div className="lg:col-span-8">
            <Card className="h-full shadow-architectural">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-architectural-navy">
                    <Eye className="w-5 h-5" />
                    3D Visualization
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant={viewMode === "2d" ? "architectural" : "ghost"} 
                      size="sm"
                      onClick={() => setViewMode("2d")}
                    >
                      2D Blueprint
                    </Button>
                    <Button 
                      variant={viewMode === "3d" ? "architectural" : "ghost"} 
                      size="sm"
                      onClick={() => setViewMode("3d")}
                    >
                      3D View
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 h-[calc(100%-80px)]">
                {!isDesignGenerated ? (
                  <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                    <Home className="w-16 h-16 mb-4 opacity-50" />
                    <h3 className="text-xl font-medium mb-2">No Design Generated Yet</h3>
                    <p className="text-center px-4">
                      Configure your plot dimensions and preferences, then click "Generate Design" to see your house visualization.
                    </p>
                  </div>
                ) : viewMode === "3d" ? (
                  <Scene3D 
                    plotLength={plotLength}
                    plotWidth={plotWidth}
                    builtUpRatio={builtUpRatio[0]}
                    gardenRatio={gardenRatio[0]}
                    poolRatio={poolRatio[0]}
                    houseStyle={houseStyle}
                    theme={selectedTheme}
                  />
                ) : (
                  <Blueprint2D 
                    plotLength={plotLength}
                    plotWidth={plotWidth}
                    builtUpRatio={builtUpRatio[0]}
                    gardenRatio={gardenRatio[0]}
                    poolRatio={poolRatio[0]}
                    parkingRatio={parkingRatio[0]}
                    designPrompt={designPrompt}
                    theme={selectedTheme}
                  />
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Theme Selector Footer - Only show after design is generated */}
        {isDesignGenerated && (
          <ThemeSelector 
            selectedTheme={selectedTheme}
            onThemeChange={setSelectedTheme}
          />
        )}
      </div>
    </section>
  );
};

export default DesignInterface;