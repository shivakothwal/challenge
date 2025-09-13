import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Palette, Check } from "lucide-react";

interface Theme {
  id: string;
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  preview: string;
}

const themes: Theme[] = [
  {
    id: "modern",
    name: "Modern Minimalist",
    description: "Clean white and glass with contemporary lines",
    colors: {
      primary: "#ffffff",
      secondary: "#f8f9fa",
      accent: "#007bff"
    },
    preview: "bg-white border-2 border-gray-200"
  },
  {
    id: "luxury",
    name: "Luxury Gold",
    description: "Rich materials with gold accents and warm tones",
    colors: {
      primary: "#8b7355",
      secondary: "#f4f1eb",
      accent: "#d4af37"
    },
    preview: "bg-amber-100 border-2 border-amber-400"
  },
  {
    id: "natural",
    name: "Natural Earth",
    description: "Earthy tones with natural materials and textures",
    colors: {
      primary: "#8b6f47",
      secondary: "#f5f3f0",
      accent: "#6b8e23"
    },
    preview: "bg-amber-50 border-2 border-green-600"
  },
  {
    id: "industrial",
    name: "Industrial Steel",
    description: "Bold steel and concrete with urban aesthetics",
    colors: {
      primary: "#5a5a5a",
      secondary: "#e8e8e8",
      accent: "#ff6b35"
    },
    preview: "bg-gray-200 border-2 border-gray-600"
  },
  {
    id: "tropical",
    name: "Tropical Paradise",
    description: "Bright colors with beach-inspired elements",
    colors: {
      primary: "#00b4d8",
      secondary: "#caf0f8",
      accent: "#f72585"
    },
    preview: "bg-cyan-100 border-2 border-cyan-500"
  },
  {
    id: "scandinavian",
    name: "Scandinavian Light",
    description: "Light woods with cozy and functional design",
    colors: {
      primary: "#f7f6f3",
      secondary: "#e8e5e0",
      accent: "#b8860b"
    },
    preview: "bg-stone-50 border-2 border-yellow-600"
  }
];

interface ThemeSelectorProps {
  selectedTheme: string;
  onThemeChange: (themeId: string) => void;
}

const ThemeSelector = ({ selectedTheme, onThemeChange }: ThemeSelectorProps) => {
  return (
    <div className="w-full">
      <Card className="shadow-architectural mt-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-architectural-navy">
          <Palette className="w-5 h-5" />
          Choose Design Theme
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {themes.map((theme) => (
            <Button
              key={theme.id}
              variant="outline"
              className={`h-auto p-4 flex flex-col items-start gap-3 transition-all ${
                selectedTheme === theme.id 
                  ? 'ring-2 ring-architectural-blue border-architectural-blue' 
                  : 'hover:border-architectural-blue/50'
              }`}
              onClick={() => onThemeChange(theme.id)}
            >
              <div className="flex items-center justify-between w-full">
                <div className={`w-8 h-8 rounded-md ${theme.preview}`} />
                {selectedTheme === theme.id && (
                  <Check className="w-5 h-5 text-architectural-blue" />
                )}
              </div>
              <div className="text-left">
                <h4 className="font-medium text-sm">{theme.name}</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {theme.description}
                </p>
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
    </div>
  );
};

export default ThemeSelector;