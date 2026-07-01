import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment, ContactShadows, Torus, Sphere, Cylinder } from '@react-three/drei'

// Procedural "plate of food" built from primitives since we have no external 3D models.
// A gold-rimmed plate with a mound of "food" and garnish spheres, slowly rotating.
function PlateModel() {
  const groupRef = useRef()

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.5
    }
  })

  return (
    <group ref={groupRef}>
      {/* Plate base */}
      <Cylinder args={[2.4, 2.4, 0.15, 64]} position={[0, -0.3, 0]}>
        <meshStandardMaterial color="#1a1a1e" metalness={0.6} roughness={0.25} />
      </Cylinder>

      {/* Gold rim */}
      <Torus args={[2.35, 0.06, 32, 100]} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.22, 0]}>
        <meshStandardMaterial color="#d4992c" metalness={0.9} roughness={0.2} />
      </Torus>

      {/* Inner plate surface */}
      <Cylinder args={[2.1, 2.1, 0.05, 64]} position={[0, -0.22, 0]}>
        <meshStandardMaterial color="#0e0e10" metalness={0.4} roughness={0.4} />
      </Cylinder>

      {/* Food mound (main dish) */}
      <Sphere args={[0.9, 32, 32]} position={[0, 0.25, 0]} scale={[1, 0.6, 1]}>
        <meshStandardMaterial color="#b8602c" roughness={0.6} />
      </Sphere>

      {/* Garnish pieces */}
      {[...Array(6)].map((_, i) => {
        const angle = (i / 6) * Math.PI * 2
        return (
          <Sphere
            key={i}
            args={[0.14, 16, 16]}
            position={[Math.cos(angle) * 1.2, 0.05, Math.sin(angle) * 1.2]}
          >
            <meshStandardMaterial color={i % 2 === 0 ? '#2f6b2f' : '#c4332b'} roughness={0.5} />
          </Sphere>
        )
      })}

      {/* Saffron drizzle dots */}
      {[...Array(10)].map((_, i) => {
        const angle = (i / 10) * Math.PI * 2
        const radius = 0.5 + (i % 3) * 0.2
        return (
          <Sphere
            key={`s-${i}`}
            args={[0.035, 8, 8]}
            position={[Math.cos(angle) * radius, 0.55, Math.sin(angle) * radius]}
          >
            <meshStandardMaterial color="#f3d893" emissive="#d4992c" emissiveIntensity={0.4} />
          </Sphere>
        )
      })}
    </group>
  )
}

export default function RotatingPlate3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{ position: [0, 2.6, 5.2], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 6, 5]}
          intensity={1.2}
          color="#f3d893"
          castShadow
        />
        <pointLight position={[-5, 2, -3]} intensity={0.5} color="#d4992c" />

        <Suspense fallback={null}>
          <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.6}>
            <PlateModel />
          </Float>
          <ContactShadows position={[0, -0.65, 0]} opacity={0.5} scale={8} blur={2.5} far={2} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  )
}
