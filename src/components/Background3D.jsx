import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useState, useEffect } from 'react';

function MovingGraphSheet() {
  const gridRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (gridRef.current) {
      // Smooth diagonal scrolling
      // Modulo 1.0 ensures the "snap" back is invisible
      gridRef.current.position.x = (t * 0.15) % 1.0;
      gridRef.current.position.y = -(t * 0.15) % 1.0;
    }
  });

  return (
    <group ref={gridRef}>
      {/* 1. MINOR GRID (Small squares) 
          Setting both color arguments to the same value removes the "central line" highlight.
      */}
      <gridHelper 
        args={[100, 100, "#C5A368", "#C5A368"]} 
        rotation={[Math.PI / 2, 0, 0]} 
        transparent
        opacity={0.1} // Dim small lines
      />

      {/* 2. MAJOR GRID (Bolder squares every 10 units)
          Again, keeping colors identical to ensure no "central" bias.
      */}
      <gridHelper 
        args={[100, 10, "#C5A368", "#C5A368"]} 
        rotation={[Math.PI / 2, 0, 0]} 
        position={[0, 0, 0.01]}
        transparent
        opacity={0.3} // Slightly brighter major lines
      />
    </group>
  );
}

export default function Background3D() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 bg-[#050505]">
      {isMounted && (
        <Canvas 
          orthographic 
          camera={{ zoom: 80, position: [0, 0, 10] }}
          gl={{ antialias: true }}
        >
          <MovingGraphSheet />
        </Canvas>
      )}

      {/* VIGNETTE: This is likely what is making your "central" grid look brighter. 
          The radial gradient creates a spotlight effect. 
          Adjust the % values below to control the "fade" distance. 
      */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)] opacity-80" />
    </div>
  );
}