import { Canvas } from "@react-three/fiber";
import { useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

// Fonction pour créer une étoile brillante qui flotte
function Star({ position, color, size, speed }) {
  const meshRef = useRef();
  const initialY = useRef(position[1]);
  const timeOffset = useRef(Math.random() * Math.PI * 2);
  const initialPosition = useRef([...position]);

  useFrame((state) => {
    if (meshRef.current) {
      // Animation de flottement dans l'espace (mouvement 3D)
      const time = state.clock.elapsedTime;
      meshRef.current.position.x = initialPosition.current[0] + Math.sin(time * speed + timeOffset.current) * 0.3;
      meshRef.current.position.y = initialY.current + Math.sin(time * speed * 1.2 + timeOffset.current) * 0.5;
      meshRef.current.position.z = initialPosition.current[2] + Math.cos(time * speed * 0.8 + timeOffset.current) * 0.3;

      // Rotation lente
      meshRef.current.rotation.x += 0.003;
      meshRef.current.rotation.y += 0.002;

      // Pulsation de luminosité
      const pulse = Math.sin(time * 2 + timeOffset.current) * 0.4 + 0.6;
      meshRef.current.material.emissiveIntensity = pulse * 2;
    }
  });

  // Créer une géométrie de sphère pour les étoiles
  const geometry = useMemo(() => {
    return new THREE.SphereGeometry(size, 16, 16);
  }, [size]);

  return (
    <mesh ref={meshRef} position={position} geometry={geometry}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.5}
        metalness={0.3}
        roughness={0.2}
      />
    </mesh>
  );
}

function FloatingStars() {
  const stars = [];
  const colors = ["#00ff88", "#ff7f50", "#ffffff"];

  // Créer de nombreuses étoiles avec différentes tailles et couleurs réparties sur tout l'écran
  for (let i = 0; i < 500; i++) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 0.08 + 0.02; // Petites sphères entre 0.02 et 0.1
    const speed = Math.random() * 0.5 + 0.3; // Vitesse de flottement

    // Distribution sur tout l'écran (large zone)
    stars.push(
      <Star
        key={i}
        position={[
          (Math.random() - 0.5) * 100,  // Large distribution horizontale
          (Math.random() - 0.5) * 100,  // Large distribution verticale
          (Math.random() - 0.5) * 80,   // Distribution en profondeur
        ]}
        color={color}
        size={size}
        speed={speed}
      />
    );
  }

  return <group>{stars}</group>;
}

export default function ThreeScene() {
  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100vh", backgroundColor: "#0a1929", zIndex: -1 }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[0, 0, 0]} intensity={0.5} color="#00ff88" />
        <pointLight position={[10, 10, 10]} intensity={0.3} color="#ff7f50" />
        <FloatingStars />
      </Canvas>
    </div>
  );
}
