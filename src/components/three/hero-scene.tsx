import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, useTexture } from '@react-three/drei'
import * as THREE from 'three'

import collage from '@/assets/s-collage.webp'

const BRAND = { purple: '#92278f', pink: '#f172ac', cyan: '#2cc4f4' }

type Pointer = { x: number; y: number }

/* ---------- the extruded S: collage face + 30 stacked purple slices ---------- */

const sliceVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const sliceFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    if (texture2D(uMap, vUv).a < 0.5) discard;
    gl_FragColor = vec4(uColor, 1.0);
    #include <colorspace_fragment>
  }
`

function ExtrudedS({ onReady }: { onReady: () => void }) {
  const tex = useTexture(collage)
  const size = 3.15
  const depth = 0.4
  const slices = 30

  useLayoutEffect(() => {
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    tex.needsUpdate = true
    onReady()
  }, [tex, onReady])

  const sliceMaterials = useMemo(() => {
    const a = new THREE.Color('#b13bab')
    const b = new THREE.Color('#5d1659')
    return Array.from({ length: slices }, (_, i) => {
      const color = a.clone().lerp(b, i / (slices - 1))
      return new THREE.ShaderMaterial({
        uniforms: { uMap: { value: tex }, uColor: { value: color } },
        vertexShader: sliceVertex,
        fragmentShader: sliceFragment,
        side: THREE.DoubleSide,
      })
    })
  }, [tex])

  return (
    <group>
      <mesh position-z={depth / 2 + 0.002}>
        <planeGeometry args={[size, size]} />
        <meshStandardMaterial map={tex} alphaTest={0.5} roughness={0.35} metalness={0.05} />
      </mesh>
      {sliceMaterials.map((mat, i) => (
        <mesh key={i} position-z={depth / 2 - (i / (slices - 1)) * depth} material={mat} renderOrder={-1}>
          <planeGeometry args={[size, size]} />
        </mesh>
      ))}
    </group>
  )
}

/* ---------- the brand "i" pill: pink top, cyan bottom, purple ball ---------- */

function Pill({ scale = 1 }: { scale?: number }) {
  const R = 0.17 * scale
  const L = 0.36 * scale
  const gloss = { roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08 }
  return (
    <group>
      <mesh position-y={L / 4}>
        <cylinderGeometry args={[R, R, L / 2, 32]} />
        <meshPhysicalMaterial color={BRAND.pink} {...gloss} />
      </mesh>
      <mesh position-y={L / 2}>
        <sphereGeometry args={[R, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial color={BRAND.pink} {...gloss} />
      </mesh>
      <mesh position-y={-L / 4}>
        <cylinderGeometry args={[R, R, L / 2, 32]} />
        <meshPhysicalMaterial color={BRAND.cyan} {...gloss} />
      </mesh>
      <mesh position-y={-L / 2}>
        <sphereGeometry args={[R, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
        <meshPhysicalMaterial color={BRAND.cyan} {...gloss} />
      </mesh>
      <mesh>
        <sphereGeometry args={[R * 1.04, 32, 24]} />
        <meshPhysicalMaterial color={BRAND.purple} {...gloss} />
      </mesh>
    </group>
  )
}

const orbitDefs = [
  { radius: 2.15, speed: 0.35, phase: 0, scale: 1, tilt: -0.45 },
  { radius: 2.5, speed: -0.25, phase: 2.2, scale: 0.8, tilt: 0 },
  { radius: 1.95, speed: 0.18, phase: 4.1, scale: 0.65, tilt: 0.45 },
]

/** soft blob shadow so the floating S feels grounded on a white page */
function useBlobTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')!
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    grad.addColorStop(0, 'rgba(110,30,106,0.38)')
    grad.addColorStop(1, 'rgba(110,30,106,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 128, 128)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])
}

function Scene({
  pointer,
  reduceMotion,
  onReady,
}: {
  pointer: React.RefObject<Pointer>
  reduceMotion: boolean
  onReady: () => void
}) {
  const sRef = useRef<THREE.Group>(null!)
  const orbitRefs = useRef<(THREE.Group | null)[]>([])
  const beadRefs = useRef<(THREE.Mesh | null)[]>([])
  const shadowRef = useRef<THREE.Mesh>(null!)
  const blob = useBlobTexture()
  const spin = useRef({ value: 0, vel: 0 })
  const cur = useRef({ rx: 0, ry: 0 })

  const beads = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => ({
        color: [BRAND.purple, BRAND.pink, BRAND.cyan][i % 3],
        size: 0.05 + Math.random() * 0.06,
        a: Math.random() * Math.PI * 2,
        r: 1.9 + Math.random() * 1.1,
        y: (Math.random() - 0.5) * 3,
        s: 0.1 + Math.random() * 0.25,
      })),
    [],
  )

  useFrame((state, dt) => {
    const t = reduceMotion ? 0 : state.clock.elapsedTime
    const { x, y } = pointer.current
    const sx = typeof window !== 'undefined' ? window.scrollY / Math.max(1, window.innerHeight) : 0

    cur.current.rx += (y * 0.5 - cur.current.rx) * Math.min(1, dt * 4)
    cur.current.ry += (x * 0.9 + Math.sin(t * 0.5) * 0.18 - cur.current.ry) * Math.min(1, dt * 4)
    spin.current.value += spin.current.vel
    spin.current.vel *= 0.94

    sRef.current.rotation.set(
      cur.current.rx + sx * 0.25,
      cur.current.ry + spin.current.value + sx * 0.6,
      Math.sin(t * 0.35) * 0.04,
    )
    const bob = Math.sin(t * 0.9) * 0.09
    sRef.current.position.y = bob
    if (shadowRef.current) {
      const k = 1 - bob * 0.8
      shadowRef.current.scale.set(3.0 * k, 1.5 * k, 1)
    }

    orbitDefs.forEach((o, i) => {
      const g = orbitRefs.current[i]
      if (!g) return
      const a = t * o.speed + o.phase
      g.position.set(Math.cos(a) * o.radius, Math.sin(a) * o.radius * 0.32 + o.tilt, Math.sin(a) * o.radius * 0.75)
      g.rotation.set(t * 0.6 + o.phase, t * 0.4, 0.5 + o.tilt)
    })
    beads.forEach((b, i) => {
      const m = beadRefs.current[i]
      if (!m) return
      const a = b.a + t * b.s
      m.position.set(Math.cos(a) * b.r, b.y + Math.sin(t * 0.7 + b.a) * 0.15, Math.sin(a) * b.r * 0.6 - 0.3)
    })
  })

  // drag to spin
  const gl = useThree((state) => state.gl)
  useEffect(() => {
    const el = gl.domElement
    let last: number | null = null
    const down = (e: PointerEvent) => {
      last = e.clientX
      el.setPointerCapture(e.pointerId)
    }
    const move = (e: PointerEvent) => {
      if (last === null) return
      spin.current.vel += (e.clientX - last) * 0.0016
      last = e.clientX
    }
    const up = () => (last = null)
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [gl])

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[2, 3, 5]} intensity={1.6} />
      <pointLight position={[-3, 1.5, 2.5]} color={BRAND.pink} intensity={14} distance={14} />
      <pointLight position={[3, -1.6, 2]} color={BRAND.cyan} intensity={12} distance={14} />

      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 6, 2]} scale={[7, 3, 1]} />
        <Lightformer form="rect" color={BRAND.pink} intensity={2.2} position={[-6, 1, 1]} scale={[3, 6, 1]} />
        <Lightformer form="rect" color={BRAND.cyan} intensity={2} position={[6, -1, 1]} scale={[3, 6, 1]} />
        <Lightformer form="rect" color="#ffffff" intensity={1.2} position={[0, -1, -6]} scale={[8, 4, 1]} />
      </Environment>

      <mesh ref={shadowRef} rotation-x={-Math.PI / 2} position={[0, -1.85, 0]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={blob} transparent depthWrite={false} />
      </mesh>

      <group ref={sRef}>
        <Suspense fallback={null}>
          <ExtrudedS onReady={onReady} />
        </Suspense>
      </group>

      {orbitDefs.map((o, i) => (
        <group
          key={i}
          ref={(el) => {
            orbitRefs.current[i] = el
          }}
        >
          <Pill scale={o.scale} />
        </group>
      ))}
      {beads.map((b, i) => (
        <mesh
          key={i}
          ref={(el) => {
            beadRefs.current[i] = el
          }}
        >
          <sphereGeometry args={[b.size, 24, 16]} />
          <meshPhysicalMaterial color={b.color} roughness={0.2} clearcoat={1} />
        </mesh>
      ))}
    </>
  )
}

export default function HeroScene({
  pointer,
  active,
  reduceMotion,
  onReady,
}: {
  pointer: React.RefObject<Pointer>
  active: boolean
  reduceMotion: boolean
  onReady: () => void
}) {
  return (
    <Canvas
      flat
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ fov: 35, position: [0, 0, 7.4], near: 0.1, far: 100 }}
      gl={{ alpha: true, antialias: true }}
      style={{ touchAction: 'pan-y', cursor: 'grab' }}
      aria-hidden
    >
      <Scene pointer={pointer} reduceMotion={reduceMotion} onReady={onReady} />
    </Canvas>
  )
}
