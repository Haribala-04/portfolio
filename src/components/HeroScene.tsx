import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Text } from '@react-three/drei'
import * as THREE from 'three'

const SYMBOLS = ['{ }', '</>', 'Java', 'SQL', '()', 'JS', 'Py', '=>']

function Core() {
  const group = useRef<THREE.Group>(null)
  useFrame((state, dt) => {
    if (!group.current) return
    const { x, y } = state.pointer
    group.current.rotation.y += dt * 0.25
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.4, 0.05)
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, x * 0.5, 0.05)
  })
  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial color="#4d7cff" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh scale={0.75}>
        <octahedronGeometry args={[1.5, 0]} />
        <meshBasicMaterial color="#9b5cff" wireframe transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useRef<Float32Array>()
  if (!positions.current) {
    const a = new Float32Array(count * 3)
    for (let i = 0; i < a.length; i++) a[i] = (Math.random() - 0.5) * 14
    positions.current = a
  }
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.03
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions.current} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#22d3ee" transparent opacity={0.7} sizeAttenuation />
    </points>
  )
}

function Symbols() {
  return (
    <>
      {SYMBOLS.map((s, i) => {
        const a = (i / SYMBOLS.length) * Math.PI * 2
        return (
          <Float key={s} speed={1.2} floatIntensity={1.2} position={[Math.cos(a) * 3.6, Math.sin(a) * 2.2, -1 - (i % 3)]}>
            <Text fontSize={0.4} color={i % 2 ? '#22d3ee' : '#9b5cff'} fillOpacity={0.75} anchorX="center" anchorY="middle">
              {s}
            </Text>
          </Float>
        )
      })}
    </>
  )
}

export default function HeroScene({ mobile, reduceMotion }: { mobile: boolean; reduceMotion: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      dpr={[1, mobile ? 1.25 : 1.75]}
      frameloop={reduceMotion ? 'demand' : 'always'}
      gl={{ antialias: !mobile, powerPreference: 'high-performance' }}
      aria-hidden
    >
      <Core />
      <Particles count={mobile ? 250 : 700} />
      {!mobile && (
        <Suspense fallback={null}>
          <Symbols />
        </Suspense>
      )}
    </Canvas>
  )
}
