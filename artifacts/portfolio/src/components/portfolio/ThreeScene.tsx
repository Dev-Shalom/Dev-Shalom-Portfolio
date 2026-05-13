import { useRef, Suspense, useState, useEffect, Component } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function GeometricMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += 0.002;
    meshRef.current.rotation.y += 0.003;
    const targetX = (state.pointer.x * Math.PI) / 6;
    const targetY = (state.pointer.y * Math.PI) / 12;
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetX, 0.05);
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, -targetY, 0.05);
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[2, 0]} />
      <meshBasicMaterial color="#00e5ff" wireframe />
    </mesh>
  );
}

class WebGLErrorBoundary extends Component<{ children: React.ReactNode; onError: () => void }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function CSSOrbit() {
  return (
    <div className="css-orbit-scene">
      <div className="orbit-ring orbit-ring-1" />
      <div className="orbit-ring orbit-ring-2" />
      <div className="orbit-ring orbit-ring-3" />
      <div className="orbit-core" />
      <div className="orbit-dot orbit-dot-1" />
      <div className="orbit-dot orbit-dot-2" />
      <div className="orbit-dot orbit-dot-3" />
    </div>
  );
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return !!ctx;
  } catch {
    return false;
  }
}

export function ThreeScene() {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setWebglSupported(detectWebGL());
  }, []);

  const handleWebGLError = () => setWebglSupported(false);

  if (webglSupported === null) return null;

  return (
    <div className="three-scene-wrapper">
      {webglSupported ? (
        <WebGLErrorBoundary onError={handleWebGLError}>
          <Suspense fallback={<CSSOrbit />}>
            <Canvas
              gl={{ antialias: true, alpha: true }}
              style={{ background: 'transparent', width: '100%', height: '100%' }}
              camera={{ position: [0, 0, 5], fov: 45 }}
            >
              <ambientLight intensity={0.3} />
              <pointLight position={[10, 10, 10]} color="#00e5ff" intensity={2} />
              <pointLight position={[-10, -10, -10]} color="#9333ea" intensity={1.5} />
              <GeometricMesh />
              <OrbitControls enableZoom={false} enablePan={false} />
            </Canvas>
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        <CSSOrbit />
      )}
    </div>
  );
}
