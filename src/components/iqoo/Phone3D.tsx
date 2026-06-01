import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows, Float } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

/**
 * Procedural iQOO Neo 9 Pro phone model — red + white dual-tone,
 * dual large camera modules, glossy edges. No external GLB required.
 */
function Phone({ scrollRotation = 0 }: { scrollRotation?: number }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = scrollRotation + Math.sin(t * 0.4) * 0.25;
    group.current.rotation.x = Math.sin(t * 0.3) * 0.05 - 0.05;
  });

  // Phone body dimensions
  const w = 1.6, h = 3.3, d = 0.16, r = 0.18;

  return (
    <group ref={group} position={[0, 0, 0]}>
      {/* RED back half */}
      <mesh position={[0, h / 4, -d / 2]} castShadow receiveShadow>
        <boxGeometry args={[w, h / 2, d]} />
        <meshPhysicalMaterial
          color="#ff2020"
          metalness={0.4}
          roughness={0.25}
          clearcoat={1}
          clearcoatRoughness={0.05}
          reflectivity={0.8}
        />
      </mesh>

      {/* WHITE back half */}
      <mesh position={[0, -h / 4, -d / 2]} castShadow receiveShadow>
        <boxGeometry args={[w, h / 2, d]} />
        <meshPhysicalMaterial
          color="#ffffff"
          metalness={0.2}
          roughness={0.3}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Front display (glossy black glass) */}
      <mesh position={[0, 0, d / 2 + 0.001]} castShadow>
        <boxGeometry args={[w - 0.06, h - 0.06, 0.02]} />
        <meshPhysicalMaterial
          color="#050505"
          metalness={0.9}
          roughness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.02}
          reflectivity={1}
        />
      </mesh>

      {/* Subtle screen glow */}
      <mesh position={[0, 0, d / 2 + 0.012]}>
        <planeGeometry args={[w - 0.12, h - 0.18]} />
        <meshBasicMaterial color="#ff2020" transparent opacity={0.06} />
      </mesh>

      {/* Camera island (rounded rectangle plate) */}
      <mesh position={[-0.35, h / 2 - 0.55, -d / 2 - 0.04]} castShadow>
        <boxGeometry args={[1.0, 0.7, 0.06]} />
        <meshPhysicalMaterial color="#1a0303" metalness={0.95} roughness={0.2} clearcoat={1} />
      </mesh>

      {/* Camera lens 1 */}
      <mesh position={[-0.62, h / 2 - 0.55, -d / 2 - 0.1]} castShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.08, 48]} />
        <meshPhysicalMaterial color="#0a0a0a" metalness={1} roughness={0.1} />
      </mesh>
      <mesh position={[-0.62, h / 2 - 0.55, -d / 2 - 0.14]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.18, 0.21, 48]} />
        <meshStandardMaterial color="#ff2020" emissive="#ff2020" emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[-0.62, h / 2 - 0.55, -d / 2 - 0.16]}>
        <cylinderGeometry args={[0.16, 0.16, 0.02, 48]} />
        <meshPhysicalMaterial color="#000814" metalness={1} roughness={0.05} />
      </mesh>

      {/* Camera lens 2 */}
      <mesh position={[-0.08, h / 2 - 0.55, -d / 2 - 0.1]} castShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.08, 48]} />
        <meshPhysicalMaterial color="#0a0a0a" metalness={1} roughness={0.1} />
      </mesh>
      <mesh position={[-0.08, h / 2 - 0.55, -d / 2 - 0.14]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.18, 0.21, 48]} />
        <meshStandardMaterial color="#ff2020" emissive="#ff2020" emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[-0.08, h / 2 - 0.55, -d / 2 - 0.16]}>
        <cylinderGeometry args={[0.16, 0.16, 0.02, 48]} />
        <meshPhysicalMaterial color="#000814" metalness={1} roughness={0.05} />
      </mesh>

      {/* Flash dot */}
      <mesh position={[0.35, h / 2 - 0.55, -d / 2 - 0.1]}>
        <cylinderGeometry args={[0.06, 0.06, 0.06, 24]} />
        <meshStandardMaterial color="#fff8dc" emissive="#fff8dc" emissiveIntensity={0.8} />
      </mesh>

      {/* iQOO logo strip */}
      <mesh position={[0.55, -h / 2 + 0.4, -d / 2 - 0.01]}>
        <planeGeometry args={[0.5, 0.12]} />
        <meshBasicMaterial color="#222" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

const Phone3D = ({ scrollRotation = 0 }: { scrollRotation?: number }) => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0.2, 5.2], fov: 32 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.35} />
        <spotLight position={[5, 8, 5]} angle={0.4} penumbra={1} intensity={1.2} castShadow color="#ffffff" />
        <pointLight position={[-4, -2, -3]} intensity={1.5} color="#ff2020" />
        <pointLight position={[4, 3, 2]} intensity={0.8} color="#ffffff" />
        <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.6}>
          <Phone scrollRotation={scrollRotation} />
        </Float>
        <ContactShadows position={[0, -1.9, 0]} opacity={0.55} scale={6} blur={2.4} far={3} color="#ff2020" />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
};

export default Phone3D;
