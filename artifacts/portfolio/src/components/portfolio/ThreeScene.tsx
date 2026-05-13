import { useRef, Suspense, useState, useEffect, Component } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function GeometricMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const autoRot = useRef({ y: 0, x: 0 });

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Continuous auto-spin — accumulate base rotation over time
    autoRot.current.y += delta * 0.5;
    autoRot.current.x += delta * 0.18;

    // Mouse adds an extra tilt on top of the auto-spin
    const pointerY = state.pointer.x * (Math.PI / 7);
    const pointerX = -state.pointer.y * (Math.PI / 14);

    // Smooth lerp toward (auto rotation + pointer influence)
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      autoRot.current.y + pointerY,
      0.06
    );
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      autoRot.current.x + pointerX,
      0.06
    );
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[2, 1]} />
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
            </Canvas>
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        <CSSOrbit />
      )}
    </div>
  );
}
