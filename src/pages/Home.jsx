import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { OrbitControls } from '@react-three/drei';

function RotatingCube() {
  const meshRef = useRef();
  useFrame((state, delta) => (meshRef.current.rotation.x += delta * 0.5));

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="royalblue" />
    </mesh>
  );
}

export default function Home() {
  return (
    <div style={{ height: '90vh', background: '#111', color: 'white', textAlign: 'center' }}>
      <h1>Bienvenue sur mon Portfolio 3D</h1>
      <p>Introduction sur l'étudiant...</p>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <RotatingCube />
        <OrbitControls />
      </Canvas>
    </div>
  );
}
