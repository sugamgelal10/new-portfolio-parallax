
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, extend } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// FIX: Extend R3F to include standard THREE elements for JSX compatibility, resolving TS2339 errors.
extend({ Group: THREE.Group, AmbientLight: THREE.AmbientLight });

const ParticleSphere: React.FC = () => {
  const ref = useRef<THREE.Points>(null!);

  const particles = useMemo(() => {
    const temp = [];
    const sphere = new THREE.SphereGeometry(1.5, 48, 48);
    const positions = sphere.attributes.position.array;
    for (let i = 0; i < positions.length; i += 3) {
      temp.push(positions[i], positions[i + 1], positions[i + 2]);
    }
    return new Float32Array(temp);
  }, []);
  
  useFrame((state) => {
    if (ref.current) {
        // FIX: Use `state.mouse` for smooth mouse following.
        // This is the idiomatic R3F way and avoids incorrect DOM API usage on 3D objects.
        // We multiply by 0.5 to match the original implementation's sensitivity.
        ref.current.rotation.y += (state.mouse.x * 0.5 - ref.current.rotation.y) * 0.01;
        ref.current.rotation.x += (-state.mouse.y * 0.5 - ref.current.rotation.x) * 0.01;
        
        // Gentle constant rotation
        ref.current.rotation.y += 0.0005;
        ref.current.rotation.x += 0.0005;
    }
  });

  return (
    <group>
      <Points ref={ref} positions={particles} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#06b6d4"
          size={0.015}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const HeroScene: React.FC = () => {
  return (
    <Canvas
      camera={{ position: [0, 0, 3] }}
      style={{ background: 'linear-gradient(180deg, #111111 0%, #0a0a0a 100%)' }}
    >
      <ambientLight intensity={0.5} />
      <ParticleSphere />
    </Canvas>
  );
};

export default HeroScene;
