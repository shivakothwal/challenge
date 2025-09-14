import { useRef, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Grid, Box, Plane } from "@react-three/drei";
import * as THREE from "three";

interface Scene3DProps {
  plotLength: number;
  plotWidth: number;
  builtUpRatio: number;
  gardenRatio: number;
  poolRatio: number;
  houseStyle?: number;
  theme?: string;
}

// Theme-based color mapping
const getThemeColors = (theme?: string) => {
  switch (theme) {
    case "luxury":
      return { primary: "#8b7355", secondary: "#f4f1eb", accent: "#d4af37" };
    case "natural":
      return { primary: "#8b6f47", secondary: "#f5f3f0", accent: "#6b8e23" };
    case "industrial":
      return { primary: "#5a5a5a", secondary: "#e8e8e8", accent: "#ff6b35" };
    case "tropical":
      return { primary: "#00b4d8", secondary: "#caf0f8", accent: "#f72585" };
    case "scandinavian":
      return { primary: "#f7f6f3", secondary: "#e8e5e0", accent: "#b8860b" };
    default: // modern
      return { primary: "#ffffff", secondary: "#f8f9fa", accent: "#007bff" };
  }
};

// Controls component that properly accesses camera
const Controls = () => {
  const { camera, gl } = useThree();
  
  return (
    <OrbitControls 
      args={[camera, gl.domElement]}
      enablePan={true}
      enableZoom={true}
      enableRotate={true}
      autoRotate={false}
      enableDamping={false}
      target={[0, 0, 0]}
      minDistance={10}
      maxDistance={30}
      minPolarAngle={0.1}
      maxPolarAngle={Math.PI / 2.2}
      zoomSpeed={0.5}
      rotateSpeed={0.5}
      panSpeed={0.5}
    />
  );
};

// Modern House Model 1 - Contemporary Villa
const ModernHouse1 = ({ length, width, height = 3, theme }: { length: number; width: number; height?: number; theme?: string }) => {
  const colors = getThemeColors(theme);
  return (
    <group position={[0, 0, 0]}>
      {/* Main Structure */}
      <Box args={[length, height, width]} position={[0, height / 2, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={colors.primary} />
      </Box>
      
      {/* Second Floor */}
      <Box args={[length * 0.8, height * 0.7, width * 0.8]} position={[0, height + (height * 0.7) / 2, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={colors.secondary} />
      </Box>
      
      {/* Flat Modern Roof */}
      <Box args={[length + 0.3, 0.2, width + 0.3]} position={[0, height * 1.7 + 0.1, 0]}>
        <meshStandardMaterial color="#2c2c2c" />
      </Box>
      
      {/* Main Entrance */}
      <Box args={[0.15, 2.5, 1.2]} position={[length / 2, 1.25, 0]}>
        <meshStandardMaterial color="#3a3a3a" />
      </Box>
      
      {/* Large Windows */}
      <Box args={[0.15, 1.5, 2]} position={[length / 2, 2, width / 3]}>
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
      </Box>
      <Box args={[0.15, 1.5, 2]} position={[length / 2, 2, -width / 3]}>
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
      </Box>
      
      {/* Balcony */}
      <Box args={[length * 0.6, 0.1, 1.5]} position={[0, height + 0.05, width / 2 + 0.75]}>
        <meshStandardMaterial color="#d1d5db" />
      </Box>
      <Box args={[0.1, 1, 1.5]} position={[length * 0.3, height + 0.5, width / 2 + 0.75]}>
        <meshStandardMaterial color="#9ca3af" />
      </Box>
      <Box args={[0.1, 1, 1.5]} position={[-length * 0.3, height + 0.5, width / 2 + 0.75]}>
        <meshStandardMaterial color="#9ca3af" />
      </Box>
    </group>
  );
};

// Modern House Model 2 - Minimalist Cube
const ModernHouse2 = ({ length, width, height = 3.5, theme }: { length: number; width: number; height?: number; theme?: string }) => {
  const colors = getThemeColors(theme);
  return (
    <group position={[0, 0, 0]}>
      {/* Main Cube Structure */}
      <Box args={[length, height, width]} position={[0, height / 2, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={colors.primary} />
      </Box>
      
      {/* Dark Accent Band */}
      <Box args={[length + 0.1, 0.3, width + 0.1]} position={[0, height * 0.6, 0]}>
        <meshStandardMaterial color="#1a1a1a" />
      </Box>
      
      {/* Entrance Void */}
      <Box args={[2, 2.5, 0.3]} position={[length / 2 - 1, 1.25, 0]}>
        <meshStandardMaterial color="#2c2c2c" />
      </Box>
      
      {/* Floor-to-ceiling Windows */}
      <Box args={[0.15, height - 0.5, width * 0.4]} position={[length / 2, height / 2, width * 0.25]}>
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.6} />
      </Box>
      <Box args={[0.15, height - 0.5, width * 0.4]} position={[length / 2, height / 2, -width * 0.25]}>
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.6} />
      </Box>
      
      {/* Cantilevered Section */}
      <Box args={[length * 0.4, 0.3, 2]} position={[0, height + 0.15, width / 2 + 1]}>
        <meshStandardMaterial color={colors.secondary} />
      </Box>
    </group>
  );
};

// Modern House Model 3 - L-shaped Contemporary
const ModernHouse3 = ({ length, width, height = 2.8, theme }: { length: number; width: number; height?: number; theme?: string }) => {
  const colors = getThemeColors(theme);
  return (
    <group position={[0, 0, 0]}>
      {/* Main L-shaped Structure - Part 1 */}
      <Box args={[length * 0.7, height, width * 0.6]} position={[length * 0.15, height / 2, width * 0.2]} castShadow receiveShadow>
        <meshStandardMaterial color={colors.primary} />
      </Box>
      
      {/* Main L-shaped Structure - Part 2 */}
      <Box args={[length * 0.4, height, width * 0.4]} position={[-length * 0.15, height / 2, -width * 0.1]} castShadow receiveShadow>
        <meshStandardMaterial color={colors.secondary} />
      </Box>
      
      {/* Slanted Modern Roof */}
      <Box args={[length * 0.75, 0.2, width * 0.65]} rotation={[0, 0, 0.1]} position={[length * 0.15, height + 0.3, width * 0.2]}>
        <meshStandardMaterial color="#4a4a4a" />
      </Box>
      
      {/* Glass Corner Feature */}
      <Box args={[length * 0.3, height - 0.5, 0.15]} position={[0, height / 2, 0]}>
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.8} />
      </Box>
      
      {/* Entrance */}
      <Box args={[0.15, 2.2, 1]} position={[length * 0.35, 1.1, width * 0.3]}>
        <meshStandardMaterial color="#2a2a2a" />
      </Box>
    </group>
  );
};

// Pool Component
const Pool = ({ length, width }: { length: number; width: number }) => {
  return (
    <group>
      {/* Pool Water */}
      <Box args={[length, 0.1, width]} position={[0, -0.05, 0]}>
        <meshStandardMaterial color="#0ea5e9" transparent opacity={0.8} />
      </Box>
      
      {/* Pool Edge */}
      <Box args={[length + 0.2, 0.2, width + 0.2]} position={[0, -0.1, 0]}>
        <meshStandardMaterial color="#d1d5db" />
      </Box>
    </group>
  );
};

// Garden Component
const Garden = ({ areas }: { areas: { x: number; z: number; width: number; height: number }[] }) => {
  return (
    <group>
      {areas.map((area, index) => (
        <Plane
          key={index}
          args={[area.width, area.height]}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[area.x, 0.01, area.z]}
        >
          <meshStandardMaterial color="#22c55e" />
        </Plane>
      ))}
    </group>
  );
};

// Parking Component
const Parking = ({ areas }: { areas: { x: number; z: number; width: number; height: number }[] }) => {
  return (
    <group>
      {areas.map((area, index) => (
        <Plane
          key={index}
          args={[area.width, area.height]}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[area.x, 0.005, area.z]}
        >
          <meshStandardMaterial color="#374151" />
        </Plane>
      ))}
    </group>
  );
};

const Scene3D = ({ plotLength, plotWidth, builtUpRatio, gardenRatio, poolRatio, houseStyle = 1, theme = "modern" }: Scene3DProps) => {
  // Convert feet to meters for better 3D visualization
  const plotL = plotLength * 0.3048;
  const plotW = plotWidth * 0.3048;
  
  // Calculate actual dimensions based on ratios (ensure minimum values)
  const totalArea = plotL * plotW;
  const houseArea = Math.max(totalArea * 0.2, (builtUpRatio / 100) * totalArea);
  const poolArea = (poolRatio / 100) * totalArea;
  const gardenArea = Math.max(totalArea * 0.15, (gardenRatio / 100) * totalArea);
  const parkingArea = Math.max(totalArea * 0.1, totalArea * 0.05); // Minimum 5% for parking
  
  // Calculate house dimensions
  const houseL = Math.max(3, Math.min(plotL * 0.5, Math.sqrt(houseArea * 1.2)));
  const houseW = Math.max(3, Math.min(plotW * 0.5, houseArea / houseL));
  
  // Calculate pool dimensions (optional)
  const poolL = poolArea > 0 ? Math.max(2, Math.min(plotL * 0.25, Math.sqrt(poolArea * 2))) : 0;
  const poolW = poolArea > 0 ? Math.max(1.5, Math.min(plotW * 0.25, poolArea / poolL)) : 0;
  
  // Non-overlapping layout positioning
  const houseX = -plotL * 0.25;
  const houseZ = -plotW * 0.15;
  
  const poolX = plotL * 0.25;
  const poolZ = plotW * 0.2;
  
  // Garden areas (always present, multiple sections)
  const gardenAreas = [
    { x: plotL * 0.3, z: -plotW * 0.3, width: plotL * 0.25, height: plotW * 0.2 },
    { x: -plotL * 0.35, z: plotW * 0.25, width: plotL * 0.2, height: plotW * 0.25 },
  ];
  
  // Parking areas (always present)
  const parkingAreas = [
    { x: houseX + houseL * 0.7, z: houseZ - houseW * 0.7, width: 3, height: 6 }, // Adjacent to house
  ];

  // Choose house model based on style
  const HouseComponent = houseStyle === 2 ? ModernHouse2 : houseStyle === 3 ? ModernHouse3 : ModernHouse1;

  return (
    <div className="w-full h-full bg-gradient-to-br from-sky-100 to-blue-50">
      <Canvas 
        shadows 
        camera={{ position: [15, 12, 15], fov: 60 }}
        gl={{ 
          preserveDrawingBuffer: true, 
          antialias: true,
          powerPreference: "high-performance"
        }}
      >
        <Controls />
        
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[10, 20, 10]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-far={50}
          shadow-camera-left={-20}
          shadow-camera-right={20}
          shadow-camera-top={20}
          shadow-camera-bottom={-20}
        />
        
        {/* Ground Plane */}
        <Plane args={[plotL, plotW]} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <meshLambertMaterial color="#f3f4f6" />
        </Plane>
        
        {/* Plot Boundary */}
        <group>
          <Box args={[0.1, 0.5, plotW]} position={[-plotL / 2, 0.25, 0]}>
            <meshStandardMaterial color="#6b7280" />
          </Box>
          <Box args={[0.1, 0.5, plotW]} position={[plotL / 2, 0.25, 0]}>
            <meshStandardMaterial color="#6b7280" />
          </Box>
          <Box args={[plotL, 0.5, 0.1]} position={[0, 0.25, -plotW / 2]}>
            <meshStandardMaterial color="#6b7280" />
          </Box>
          <Box args={[plotL, 0.5, 0.1]} position={[0, 0.25, plotW / 2]}>
            <meshStandardMaterial color="#6b7280" />
          </Box>
        </group>
        
        {/* House (always present) */}
        <group position={[houseX, 0, houseZ]}>
          <HouseComponent length={houseL} width={houseW} theme={theme} />
        </group>
        
        {/* Pool (optional) */}
        {poolRatio > 0 && (
          <group position={[poolX, 0, poolZ]}>
            <Pool length={poolL} width={poolW} />
          </group>
        )}
        
        {/* Garden (always present) */}
        <Garden areas={gardenAreas} />
        
        {/* Parking (always present) */}
        <Parking areas={parkingAreas} />
        
        {/* Grid */}
        <Grid args={[plotL * 2, plotW * 2, 20, 20]} position={[0, -0.01, 0]} />
      </Canvas>
    </div>
  );
};

export default Scene3D;