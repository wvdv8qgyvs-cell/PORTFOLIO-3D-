// pages/Projects.jsx
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useState } from 'react';
import { OrbitControls } from '@react-three/drei';

function Shape({ type, position, color }) {
  const meshRef = useRef();
  const [hovered, setHover] = useState(false);

  // Requirement: Simple rotation interaction [cite: 27]
  useFrame((state, delta) => (meshRef.current.rotation.y += delta));

  return (
    <mesh 
      ref={meshRef} 
      position={position} 
      onPointerOver={() => setHover(true)} 
      onPointerOut={() => setHover(false)}
      scale={hovered ? 1.5 : 1} // Requirement: Zoom on hover [cite: 27]
    >
      {type === 'box' && <boxGeometry args={[2, 2, 2]} />}
      {type === 'sphere' && <sphereGeometry args={[1.5, 32, 32]} />}
      {type === 'torus' && <torusGeometry args={[1, 0.4, 16, 100]} />}
      {type === 'icosahedron' && <icosahedronGeometry args={[1.5, 0]} />}
      <meshStandardMaterial color={hovered ? 'cyan' : color} />
    </mesh>
  );
}

export default function Projects() {
  return (
    <div style={{ height: '90vh', background: '#111' }}>
      <h1 style={{ color: 'white', textAlign: 'center' }}>Galerie de Projets 3D</h1>
      <Canvas camera={{ position: [0, 0, 8] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        
        {/* Four distinct 3D objects [cite: 26] */}
        <Shape type="box" position={[-3, 2, 0]} color="orange" />
        <Shape type="sphere" position={[3, 2, 0]} color="hotpink" />
        <Shape type="torus" position={[-3, -2, 0]} color="lightgreen" />
        <Shape type="icosahedron" position={[3, -2, 0]} color="yellow" />
        
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}
