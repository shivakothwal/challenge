import React, { useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface Blueprint2DProps {
  plotLength: number;
  plotWidth: number;
  builtUpRatio: number;
  gardenRatio: number;
  poolRatio: number;
  parkingRatio: number;
  designPrompt: string;
  theme?: string;
}

// Theme-based color mapping for 2D blueprint
const getThemeColors = (theme?: string) => {
  switch (theme) {
    case "luxury":
      return { house: "#d4af37", houseBorder: "#8b7355", background: "#f4f1eb" };
    case "natural":
      return { house: "#8fbc8f", houseBorder: "#6b8e23", background: "#f5f3f0" };
    case "industrial":
      return { house: "#a9a9a9", houseBorder: "#5a5a5a", background: "#e8e8e8" };
    case "tropical":
      return { house: "#40e0d0", houseBorder: "#00b4d8", background: "#caf0f8" };
    case "scandinavian":
      return { house: "#f5deb3", houseBorder: "#b8860b", background: "#f7f6f3" };
    default: // modern
      return { house: "#bbdefb", houseBorder: "#1565c0", background: "#ffffff" };
  }
};

const Blueprint2D = ({ plotLength, plotWidth, builtUpRatio, gardenRatio, poolRatio, parkingRatio, designPrompt, theme = "modern" }: Blueprint2DProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const drawBlueprint = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Get theme colors
    const themeColors = getThemeColors(theme);

    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;

    // Clear canvas with themed background
    ctx.fillStyle = themeColors.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid pattern (blueprint style)
    ctx.strokeStyle = "#e3f2fd";
    ctx.lineWidth = 1;
    const gridSize = 20;
    
    for (let x = 0; x <= canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    
    for (let y = 0; y <= canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Calculate dimensions and positions
    const scale = Math.min(canvas.width / plotLength, canvas.height / plotWidth) * 0.75;
    const offsetX = (canvas.width - plotLength * scale) / 2;
    const offsetY = (canvas.height - plotWidth * scale) / 2;

    // Draw plot boundary
    ctx.strokeStyle = "#1976d2";
    ctx.lineWidth = 3;
    ctx.strokeRect(offsetX, offsetY, plotLength * scale, plotWidth * scale);

    // Calculate areas ensuring minimums and totals don't exceed 100%
    const totalArea = plotLength * plotWidth;
    const usedRatio = Math.min(100, builtUpRatio + gardenRatio + poolRatio + parkingRatio);
    
    const houseArea = Math.max(totalArea * 0.15, (builtUpRatio / 100) * totalArea);
    const poolArea = (poolRatio / 100) * totalArea;
    const gardenArea = Math.max(totalArea * 0.1, (gardenRatio / 100) * totalArea);
    const parkingArea = Math.max(totalArea * 0.05, (parkingRatio / 100) * totalArea);

    // Calculate object dimensions with proper scaling
    const plotScaledLength = plotLength * scale;
    const plotScaledWidth = plotWidth * scale;
    
    // House dimensions (rectangular, better proportions)
    const houseLength = Math.min(plotScaledLength * 0.6, Math.sqrt(houseArea * scale * scale * 1.3));
    const houseWidth = Math.min(plotScaledWidth * 0.5, (houseArea * scale * scale) / houseLength);
    
    // Pool dimensions (if present)
    const poolLength = poolArea > 0 ? Math.min(plotScaledLength * 0.3, Math.sqrt(poolArea * scale * scale * 2)) : 0;
    const poolWidth = poolArea > 0 ? Math.min(plotScaledWidth * 0.25, (poolArea * scale * scale) / poolLength) : 0;
    
    // Parking dimensions (always present)
    const parkingLength = Math.min(plotScaledLength * 0.25, Math.sqrt(parkingArea * scale * scale * 2.5));
    const parkingWidth = Math.min(plotScaledWidth * 0.2, (parkingArea * scale * scale) / parkingLength);

    // Smart layout algorithm - no overlaps, within boundaries
    const objects: Array<{x: number, y: number, width: number, height: number, type: string, color: string, strokeColor: string}> = [];
    
    // Place house first (main object)
    const houseX = offsetX + (plotScaledLength - houseLength) * 0.3;
    const houseY = offsetY + (plotScaledWidth - houseWidth) * 0.4;
    objects.push({
      x: houseX, y: houseY, width: houseLength, height: houseWidth,
      type: 'house', color: themeColors.house, strokeColor: themeColors.houseBorder
    });

    // Place parking adjacent to house (common layout)
    const parkingX = houseX + houseLength + 15;
    const parkingY = houseY + (houseWidth - parkingWidth) / 2;
    
    // Check if parking fits, otherwise place it differently
    if (parkingX + parkingLength <= offsetX + plotScaledLength) {
      objects.push({
        x: parkingX, y: parkingY, width: parkingLength, height: parkingWidth,
        type: 'parking', color: '#9e9e9e', strokeColor: '#424242'
      });
    } else {
      // Place parking in front of house
      const altParkingX = houseX;
      const altParkingY = houseY - parkingWidth - 15;
      if (altParkingY >= offsetY) {
        objects.push({
          x: altParkingX, y: altParkingY, width: parkingLength, height: parkingWidth,
          type: 'parking', color: '#9e9e9e', strokeColor: '#424242'
        });
      }
    }

    // Place pool (if present) - try different positions
    if (poolArea > 0) {
      let poolPlaced = false;
      const poolPositions = [
        {x: offsetX + plotScaledLength - poolLength - 20, y: offsetY + plotScaledWidth - poolWidth - 20},
        {x: offsetX + 20, y: offsetY + plotScaledWidth - poolWidth - 20},
        {x: offsetX + plotScaledLength - poolLength - 20, y: offsetY + 20}
      ];

      for (const pos of poolPositions) {
        let overlaps = false;
        for (const obj of objects) {
          if (!(pos.x >= obj.x + obj.width || pos.x + poolLength <= obj.x ||
                pos.y >= obj.y + obj.height || pos.y + poolWidth <= obj.y)) {
            overlaps = true;
            break;
          }
        }
        
        if (!overlaps && pos.x >= offsetX && pos.y >= offsetY && 
            pos.x + poolLength <= offsetX + plotScaledLength && 
            pos.y + poolWidth <= offsetY + plotScaledWidth) {
          objects.push({
            x: pos.x, y: pos.y, width: poolLength, height: poolWidth,
            type: 'pool', color: '#81d4fa', strokeColor: '#0277bd'
          });
          poolPlaced = true;
          break;
        }
      }
    }

    // Draw all objects
    objects.forEach(obj => {
      ctx.fillStyle = obj.color;
      ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
      ctx.strokeStyle = obj.strokeColor;
      ctx.lineWidth = 2;
      ctx.strokeRect(obj.x, obj.y, obj.width, obj.height);

      // Add object-specific details
      if (obj.type === 'house') {
        // Rooms
        ctx.fillStyle = '#90caf9';
        const roomW = (obj.width - 30) / 2;
        const roomH = (obj.height - 30) / 2;
        ctx.fillRect(obj.x + 10, obj.y + 10, roomW, roomH);
        ctx.fillRect(obj.x + 15 + roomW, obj.y + 10, roomW, roomH);
        ctx.fillRect(obj.x + 10, obj.y + 15 + roomH, roomW, roomH);
        ctx.fillRect(obj.x + 15 + roomW, obj.y + 15 + roomH, roomW, roomH);

        // Door
        ctx.fillStyle = '#42a5f5';
        ctx.fillRect(obj.x + obj.width / 2 - 15, obj.y + obj.height - 2, 30, 2);
      } else if (obj.type === 'parking') {
        // Enhanced parking visualization
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        const carWidth = obj.width / 2 - 2;
        const carHeight = obj.height - 10;
        
        // Draw parking spaces
        ctx.strokeRect(obj.x + 3, obj.y + 5, carWidth, carHeight);
        ctx.strokeRect(obj.x + carWidth + 6, obj.y + 5, carWidth, carHeight);
        
        // Add parking symbols
        ctx.fillStyle = '#ffffff';
        ctx.font = '12px Arial Bold';
        ctx.textAlign = 'center';
        ctx.fillText('P', obj.x + obj.width / 4, obj.y + obj.height / 2);
        ctx.fillText('P', obj.x + (obj.width * 3) / 4, obj.y + obj.height / 2);
        
        // Label
        ctx.fillStyle = '#000000';
        ctx.font = '10px Arial';
        ctx.fillText('PARKING', obj.x + obj.width/2, obj.y - 5);
      }
    });

    // Draw garden areas in remaining spaces (ALWAYS VISIBLE)
    ctx.fillStyle = '#4ade80';
    ctx.globalAlpha = 0.8;
    
    // Enhanced garden spaces with better visibility
    const gardenSpaces = [
      {x: offsetX + 15, y: offsetY + 15, width: plotScaledLength * 0.2, height: plotScaledWidth * 0.15},
      {x: offsetX + plotScaledLength * 0.7, y: offsetY + 15, width: plotScaledLength * 0.25, height: plotScaledWidth * 0.12},
      {x: offsetX + 15, y: offsetY + plotScaledWidth * 0.75, width: plotScaledLength * 0.3, height: plotScaledWidth * 0.2}
    ];

    gardenSpaces.forEach((space, index) => {
      let canPlace = true;
      // Check for overlaps with existing objects
      for (const obj of objects) {
        if (!(space.x >= obj.x + obj.width + 15 || space.x + space.width <= obj.x - 15 ||
              space.y >= obj.y + obj.height + 15 || space.y + space.height <= obj.y - 15)) {
          canPlace = false;
          break;
        }
      }
      
      // Ensure within boundaries
      if (canPlace && space.x + space.width <= offsetX + plotScaledLength - 10 && 
          space.y + space.height <= offsetY + plotScaledWidth - 10) {
        ctx.fillRect(space.x, space.y, space.width, space.height);
        
        // Add garden details
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 2;
        ctx.strokeRect(space.x, space.y, space.width, space.height);
        
        // Add trees/plants symbols
        ctx.fillStyle = '#15803d';
        ctx.globalAlpha = 1;
        for (let i = 0; i < 3; i++) {
          const treeX = space.x + (space.width / 4) * (i + 1);
          const treeY = space.y + space.height / 2;
          ctx.beginPath();
          ctx.arc(treeX, treeY, 4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 0.8;
        
        // Label
        ctx.fillStyle = '#000000';
        ctx.font = '10px Arial';
        ctx.textAlign = 'center';
        ctx.globalAlpha = 1;
        ctx.fillText('GARDEN', space.x + space.width/2, space.y + space.height/2 + 3);
        ctx.globalAlpha = 0.8;
      }
    });
    
    ctx.globalAlpha = 1;

    // Add dimensions and labels
    ctx.fillStyle = "#1565c0";
    ctx.font = "14px Arial";
    ctx.textAlign = "center";

    // Title with prompt reference
    ctx.font = "18px Arial Bold";
    ctx.fillText("HOUSE BLUEPRINT", canvas.width / 2, 30);
    if (designPrompt) {
      ctx.font = "12px Arial";
      ctx.fillText(`Design: ${designPrompt.substring(0, 50)}${designPrompt.length > 50 ? '...' : ''}`, canvas.width / 2, 50);
    }

    // Dimensions
    ctx.font = "12px Arial";
    ctx.fillText(`${plotLength}' × ${plotWidth}'`, canvas.width / 2, canvas.height - 20);
    ctx.fillText(`Total Area: ${totalArea} sq ft`, canvas.width / 2, canvas.height - 5);

    // Updated Legend
    ctx.textAlign = "left";
    let legendY = canvas.height - 120;
    
    // Built-up Area
    ctx.fillStyle = "#1565c0";
    ctx.fillText("Built-up Area", 20, legendY);
    ctx.fillStyle = "#bbdefb";
    ctx.fillRect(15, legendY - 15, 15, 10);
    legendY += 20;

    // Pool Area
    ctx.fillStyle = "#1565c0";
    ctx.fillText("Pool Area", 20, legendY);
    ctx.fillStyle = "#81d4fa";
    ctx.fillRect(15, legendY - 15, 15, 10);
    legendY += 20;

    // Garden Area
    ctx.fillStyle = "#1565c0";
    ctx.fillText("Garden Area", 20, legendY);
    ctx.fillStyle = "#c8e6c9";
    ctx.fillRect(15, legendY - 15, 15, 10);
    legendY += 20;

    // Parking Area
    ctx.fillStyle = "#1565c0";
    ctx.fillText("Parking Area", 20, legendY);
    ctx.fillStyle = "#9e9e9e";
    ctx.fillRect(15, legendY - 15, 15, 10);
  };

  useEffect(() => {
    drawBlueprint();
  }, [plotLength, plotWidth, builtUpRatio, gardenRatio, poolRatio, parkingRatio, designPrompt, theme]);

  const downloadBlueprint = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement("a");
    link.download = `house-blueprint-${plotLength}x${plotWidth}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="w-full h-full bg-white flex flex-col">
      <div className="flex justify-between items-center p-4 bg-architectural-navy text-white">
        <h3 className="text-lg font-semibold">2D Blueprint View</h3>
        <Button onClick={downloadBlueprint} variant="secondary" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Download Blueprint
        </Button>
      </div>
      <div className="flex-1 flex items-center justify-center p-4">
        <canvas 
          ref={canvasRef}
          className="border border-gray-300 shadow-lg max-w-full max-h-full"
          style={{ backgroundColor: "#ffffff" }}
        />
      </div>
    </div>
  );
};

export default Blueprint2D;