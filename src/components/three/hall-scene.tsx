import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

import {
  boothSpecs,
  clamp,
  easeOut,
  toX,
  toZ,
  type BoothSpec,
} from '@/lib/hall'
import { customBooths, standardBooths } from '@/lib/content'

const BRAND = ['#92278f', '#f172ac', '#2cc4f4'] as const
const INK = '#241c2c'

/* ---------- shared geometry / materials ---------- */

const BOX = new THREE.BoxGeometry(1, 1, 1)
const PLANE = new THREE.PlaneGeometry(1, 1)
const BOX_EDGES = new THREE.EdgesGeometry(BOX)

type Mats = ReturnType<typeof makeMaterials>
function makeMaterials() {
  const std = (color: string, o: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.02, envMapIntensity: 0.5, ...o })
  return {
    carpet: std('#d8cce2', { roughness: 1 }),
    wall: std('#ffffff', { roughness: 0.55 }),
    fascia: BRAND.map((c) => std(c, { roughness: 0.4 })),
    gfx: BRAND.map((c) => std(c, { emissive: c, emissiveIntensity: 0.15, roughness: 0.4 })),
    counter: BRAND.map((c) => std(c, { roughness: 0.3, metalness: 0.1 })),
    islandPlate: std('#efe6f5', { roughness: 0.35, metalness: 0.1 }),
    tower: BRAND.map((c) =>
      std(c, { roughness: 0.25, metalness: 0.15, emissive: c, emissiveIntensity: 0.1, envMapIntensity: 0.9 }),
    ),
    cap: new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }),
    pinkLine: new THREE.LineBasicMaterial({ color: BRAND[1] }),
  }
}

/* ---------- booths ---------- */

type Prog = React.RefObject<number>
const H = 0.44

function StandardBooth({ spec, mats, progress, shadows }: { spec: BoothSpec; mats: Mats; progress: Prog; shadows: boolean }) {
  const { plot, colorIndex, t0, dur } = spec
  const w = plot.w / 100
  const d = plot.h / 100
  const plate = useRef<THREE.Mesh>(null!)
  const walls = useRef<THREE.Group>(null!)
  const fascia = useRef<THREE.Mesh>(null!)
  const counter = useRef<THREE.Group>(null!)
  const last = useRef(-1)

  useFrame(() => {
    const p = progress.current
    const q = clamp((p - t0) / dur, 0, 1)
    if (q === last.current) return
    last.current = q
    const a = easeOut(q / 0.25)
    const wl = easeOut((q - 0.15) / 0.55)
    const f = easeOut((q - 0.65) / 0.2)
    const c = easeOut((q - 0.8) / 0.2)
    plate.current.visible = a > 0.001
    plate.current.scale.set(w * Math.max(a, 0.001), 0.03, d * Math.max(a, 0.001))
    walls.current.visible = wl > 0.001
    walls.current.scale.y = Math.max(wl, 0.001)
    fascia.current.visible = f > 0.001
    fascia.current.scale.x = w * Math.max(f, 0.001)
    counter.current.visible = c > 0.001
    counter.current.scale.y = Math.max(c, 0.001)
  })

  return (
    <group position={[toX(plot.x + plot.w / 2), 0, toZ(plot.y + plot.h / 2)]}>
      <mesh ref={plate} geometry={BOX} material={mats.carpet} position-y={0.015} receiveShadow visible={false} />
      <group ref={walls} visible={false}>
        <mesh geometry={BOX} material={mats.wall} scale={[w, H, 0.03]} position={[0, H / 2, -d / 2 + 0.015]} castShadow={shadows} receiveShadow={shadows} />
        <mesh geometry={BOX} material={mats.wall} scale={[0.03, H, d * 0.92]} position={[-w / 2 + 0.015, H / 2, -d * 0.04]} castShadow={shadows} receiveShadow={shadows} />
        <mesh geometry={BOX} material={mats.wall} scale={[0.03, H, d * 0.92]} position={[w / 2 - 0.015, H / 2, -d * 0.04]} castShadow={shadows} receiveShadow={shadows} />
        <mesh geometry={PLANE} material={mats.gfx[colorIndex]} scale={[w * 0.8, H * 0.62, 1]} position={[0, H * 0.5, -d / 2 + 0.032]} />
      </group>
      <mesh ref={fascia} geometry={BOX} material={mats.fascia[colorIndex]} position={[0, H - 0.035, d / 2 - 0.015]} scale={[w, 0.05, 0.03]} castShadow={shadows} visible={false} />
      <group ref={counter} position={[-w * 0.12, 0, d * 0.22]} visible={false}>
        <mesh geometry={BOX} material={mats.counter[colorIndex]} scale={[w * 0.38, 0.16, 0.12]} position-y={0.08} castShadow={shadows} />
      </group>
    </group>
  )
}

function makeLabelTexture(text: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 128
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  const paint = () => {
    const g = canvas.getContext('2d')!
    g.clearRect(0, 0, 512, 128)
    g.fillStyle = 'rgba(255,255,255,0.96)'
    g.strokeStyle = BRAND[0]
    g.lineWidth = 6
    g.beginPath()
    g.roundRect(6, 10, 500, 108, 54)
    g.fill()
    g.stroke()
    g.fillStyle = INK
    g.font = '800 56px "Bricolage Grotesque Variable", Arial, sans-serif'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText(text, 256, 66)
    texture.needsUpdate = true
  }
  paint()
  return { texture, paint }
}

function CustomBooth({ spec, mats, progress, shadows }: { spec: BoothSpec; mats: Mats; progress: Prog; shadows: boolean }) {
  const { plot, colorIndex, t0, dur, index } = spec
  const w = plot.w / 100
  const d = plot.h / 100
  const label = plot.label ?? ''
  const tw = Math.min(w * 0.55, 1.1)
  const td = Math.min(d * 0.42, 0.5)
  const th = label === 'STAGE' ? 0.25 : 0.78

  const plate = useRef<THREE.Group>(null!)
  const walls = useRef<THREE.Group>(null!)
  const sprite = useRef<THREE.Sprite>(null!)
  const counter = useRef<THREE.Group>(null!)
  const last = useRef(-1)

  const lbl = useMemo(() => makeLabelTexture(label), [label])
  useEffect(() => {
    document.fonts?.load('800 56px "Bricolage Grotesque Variable"').then(lbl.paint).catch(() => {})
  }, [lbl])

  useFrame(() => {
    const q = clamp((progress.current - t0) / dur, 0, 1)
    if (q === last.current) return
    last.current = q
    const a = easeOut(q / 0.25)
    const wl = easeOut((q - 0.15) / 0.55)
    const f = easeOut((q - 0.65) / 0.2)
    const c = easeOut((q - 0.8) / 0.2)
    plate.current.visible = a > 0.001
    plate.current.scale.set(Math.max(a, 0.001), 1, Math.max(a, 0.001))
    walls.current.visible = wl > 0.001
    walls.current.scale.y = Math.max(wl, 0.001)
    sprite.current.visible = f > 0.001
    sprite.current.material.opacity = f
    counter.current.visible = c > 0.001
    counter.current.scale.y = Math.max(c, 0.001)
  })

  return (
    <group position={[toX(plot.x + plot.w / 2), 0, toZ(plot.y + plot.h / 2)]}>
      <group ref={plate} visible={false}>
        <mesh geometry={BOX} material={mats.islandPlate} scale={[w, 0.07, d]} position-y={0.035} receiveShadow />
        <lineSegments geometry={BOX_EDGES} material={mats.pinkLine} scale={[w, 0.07, d]} position-y={0.035} />
      </group>
      <group ref={walls} position-y={0.07} visible={false}>
        <mesh geometry={BOX} material={mats.tower[colorIndex]} scale={[tw, th, td]} position-y={th / 2} castShadow={shadows} />
        <mesh geometry={BOX} material={mats.cap} scale={[tw * 1.08, 0.04, td * 1.08]} position-y={th} />
      </group>
      <sprite ref={sprite} position-y={0.07 + th + 0.17} scale={[0.82, 0.205, 1]} visible={false} renderOrder={5}>
        <spriteMaterial map={lbl.texture} transparent depthWrite={false} opacity={0} key={index} />
      </sprite>
      <group ref={counter} position={[0, 0.07, d / 2 - 0.12]} visible={false}>
        <mesh geometry={BOX} material={mats.counter[(colorIndex + 1) % 3]} scale={[Math.min(w * 0.3, 0.5), 0.16, 0.12]} position-y={0.08} castShadow={shadows} />
      </group>
    </group>
  )
}

/* ---------- hall shell ---------- */

function useLedTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 256
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    const paint = () => {
      const g = canvas.getContext('2d')!
      const grad = g.createLinearGradient(0, 0, 1024, 0)
      grad.addColorStop(0, '#92278f')
      grad.addColorStop(0.55, '#f172ac')
      grad.addColorStop(1, '#2cc4f4')
      g.fillStyle = grad
      g.fillRect(0, 0, 1024, 256)
      g.fillStyle = 'rgba(20,10,30,0.22)'
      for (let y = 0; y < 256; y += 4) g.fillRect(0, y, 1024, 1)
      g.fillStyle = '#fff'
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      g.font = '800 104px "Bricolage Grotesque Variable", Arial, sans-serif'
      g.fillText('TOP THAI BRANDS', 512, 112)
      g.font = '600 34px "Manrope Variable", Arial, sans-serif'
      g.fillText('DHAKA 2026  ·  GRAND BALLROOM', 512, 200)
      tex.needsUpdate = true
    }
    paint()
    return { tex, paint }
  }, [])
}

function tapeLines() {
  const y = 0.008
  const pts: number[] = []
  for (const b of [...standardBooths, ...customBooths]) {
    const x0 = toX(b.x), x1 = toX(b.x + b.w), z0 = toZ(b.y), z1 = toZ(b.y + b.h)
    pts.push(x0, y, z0, x1, y, z0, x1, y, z0, x1, y, z1, x1, y, z1, x0, y, z1, x0, y, z1, x0, y, z0)
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
  const line = new THREE.LineSegments(
    geo,
    new THREE.LineDashedMaterial({ color: '#a58fb8', dashSize: 0.06, gapSize: 0.045 }),
  )
  line.computeLineDistances()
  return line
}

const NV = 150
const inkTints = ['#2a2230', '#2a2230', '#f172ac', '#2cc4f4', '#8a7f95', '#92278f']

function Visitors({ progress }: { progress: Prog }) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const rects = useMemo(
    () =>
      [...standardBooths, ...customBooths].map((b) => ({
        x0: toX(b.x) - 0.06, x1: toX(b.x + b.w) + 0.06, z0: toZ(b.y) - 0.06, z1: toZ(b.y + b.h) + 0.06,
      })),
    [],
  )
  const free = useMemo(
    () => () => {
      for (let k = 0; k < 60; k++) {
        const x = (Math.random() - 0.5) * 9.2
        const z = (Math.random() - 0.5) * 4.8
        if (!rects.some((q) => x > q.x0 && x < q.x1 && z > q.z0 && z < q.z1)) return new THREE.Vector3(x, 0, z)
      }
      return new THREE.Vector3(0, 0, 2.3)
    },
    [rects],
  )
  const people = useMemo(
    () => Array.from({ length: NV }, () => ({ p: free(), to: free(), v: 0.18 + Math.random() * 0.2 })),
    [free],
  )

  useLayoutEffect(() => {
    const c = new THREE.Color()
    for (let i = 0; i < NV; i++) mesh.current.setColorAt(i, c.set(inkTints[i % inkTints.length]))
    mesh.current.instanceColor!.needsUpdate = true
    mesh.current.count = 0
  }, [])

  useFrame((_, dtRaw) => {
    const dt = Math.min(0.05, dtRaw)
    const n = Math.round(NV * easeOut((progress.current - 0.84) / 0.16))
    mesh.current.count = n
    for (let i = 0; i < n; i++) {
      const o = people[i]
      const dx = o.to.x - o.p.x, dz = o.to.z - o.p.z
      const L = Math.hypot(dx, dz)
      if (L < 0.05) o.to = free()
      else {
        const s = Math.min(L, o.v * dt) / L
        o.p.x += dx * s
        o.p.z += dz * s
      }
      dummy.position.set(o.p.x, 0.06, o.p.z)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    }
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, NV]} frustumCulled={false}>
      <capsuleGeometry args={[0.024, 0.07, 4, 8]} />
      <meshStandardMaterial roughness={0.5} />
    </instancedMesh>
  )
}

function Hall({ progress, azimuth, shadows, reduceMotion }: { progress: Prog; azimuth: React.RefObject<number>; shadows: boolean; reduceMotion: boolean }) {
  const mats = useMemo(makeMaterials, [])
  const tape = useMemo(tapeLines, [])
  const led = useLedTexture()
  const ledMat = useRef<THREE.MeshBasicMaterial>(null!)
  const key = useRef<THREE.DirectionalLight>(null!)
  const hemi = useRef<THREE.HemisphereLight>(null!)

  useEffect(() => {
    document.fonts?.load('800 104px "Bricolage Grotesque Variable"').then(led.paint).catch(() => {})
  }, [led])

  useFrame((state) => {
    const p = progress.current
    const e = easeOut((p - 0.55) / 0.45)
    key.current.intensity = 1.5 + 0.5 * e
    hemi.current.intensity = 1.05 + 0.15 * e
    ledMat.current.color.setScalar(easeOut((p - 0.7) / 0.25))

    const cam = state.camera as THREE.PerspectiveCamera
    const asp = cam.aspect
    const R = asp < 1.1 ? 10.8 : asp < 1.4 ? 10 : 8.6
    const hk = asp < 1.1 ? 0.95 : 0.66
    const a = azimuth.current + (reduceMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.12) * 0.14)
    cam.position.set(Math.sin(a) * R, R * hk, Math.cos(a) * R)
    cam.lookAt(0, -0.1, 0.25)
  })

  return (
    <>
      <hemisphereLight ref={hemi} args={['#ffffff', '#d9cde4', 1.1]} />
      <directionalLight
        ref={key}
        position={[3.5, 8, 5]}
        intensity={1.5}
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0008}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-camera-near={1}
        shadow-camera-far={20}
      />
      <Environment resolution={128} environmentIntensity={0.8}>
        <Lightformer form="rect" intensity={2.5} position={[0, 6, 2]} scale={[8, 3, 1]} />
        <Lightformer form="rect" color={BRAND[1]} intensity={1.4} position={[-6, 1, 1]} scale={[3, 6, 1]} />
        <Lightformer form="rect" color={BRAND[2]} intensity={1.4} position={[6, -1, 1]} scale={[3, 6, 1]} />
      </Environment>

      {/* floor slab + grounding shadow */}
      <mesh geometry={BOX} position={[0, -0.06, 0]} scale={[9.6, 0.12, 5.2]} receiveShadow>
        <meshStandardMaterial color="#f1ecf6" roughness={0.55} metalness={0.05} envMapIntensity={0.4} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position-y={-0.125} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <shadowMaterial opacity={0.1} />
      </mesh>
      <gridHelper args={[9.6, 24, '#d6c9e1', '#e5dcee']} scale={[1, 1, 5.2 / 9.6]} position-y={0.002} />

      {/* walls */}
      <mesh geometry={BOX} material={mats.wall} position={[0, 1, -2.64]} scale={[9.7, 2, 0.08]} receiveShadow />
      <mesh geometry={BOX} material={mats.wall} position={[-4.85, 0.275, 0]} scale={[0.08, 0.55, 5.3]} />
      <mesh geometry={BOX} material={mats.wall} position={[4.85, 0.275, 0]} scale={[0.08, 0.55, 5.3]} />
      <mesh geometry={BOX} material={mats.wall} position={[-2.8, 0.15, 2.63]} scale={[4.1, 0.3, 0.06]} />
      <mesh geometry={BOX} material={mats.wall} position={[2.8, 0.15, 2.63]} scale={[4.1, 0.3, 0.06]} />
      <mesh position={[0, 1.3, -2.595]}>
        <planeGeometry args={[4.4, 1.1]} />
        <meshBasicMaterial ref={ledMat} map={led.tex} color="#000000" toneMapped={false} />
      </mesh>

      <primitive object={tape} />

      {boothSpecs.map((spec) =>
        spec.kind === 'standard' ? (
          <StandardBooth key={`s${spec.index}`} spec={spec} mats={mats} progress={progress} shadows={shadows} />
        ) : (
          <CustomBooth key={`c${spec.index}`} spec={spec} mats={mats} progress={progress} shadows={shadows} />
        ),
      )}
      <Visitors progress={progress} />
    </>
  )
}

export default function HallScene({
  progress,
  azimuth,
  active,
  shadows,
  reduceMotion,
}: {
  progress: Prog
  azimuth: React.RefObject<number>
  active: boolean
  shadows: boolean
  reduceMotion: boolean
}) {
  return (
    <Canvas
      flat
      shadows={shadows ? { type: THREE.PCFShadowMap } : false}
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ fov: 36, position: [0, 6, 8.6], near: 0.1, far: 80 }}
      gl={{ alpha: true, antialias: true }}
      style={{ touchAction: 'pan-y', cursor: 'grab' }}
      aria-label="Interactive 3D exhibition hall. Drag to orbit; use the slider to build the floor."
    >
      <Hall progress={progress} azimuth={azimuth} shadows={shadows} reduceMotion={reduceMotion} />
    </Canvas>
  )
}
