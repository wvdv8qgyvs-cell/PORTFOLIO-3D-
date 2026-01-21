import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { OrbitControls } from '@react-three/drei';

function Avatar() {
  const meshRef = useRef();
  useFrame((state, delta) => (meshRef.current.rotation.y += delta * 0.3));

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="lightblue" />
    </mesh>
  );
}

export default function About() {
  return (
    <div style={{ padding: '50px', maxWidth: '800px', margin: 'auto', color: 'white', background: '#111', minHeight: '90vh' }}>
      <h2>À Propos de Moi</h2>
      <p>Détails sur le parcours, compétences...</p>
      <div style={{ height: '400px' }}>
        <Canvas camera={{ position: [0, 0, 3] }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Avatar />
          <OrbitControls />
        </Canvas>
      </div>
    </div>
  );
}
