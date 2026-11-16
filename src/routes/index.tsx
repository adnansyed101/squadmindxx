// src/routes/index.tsx
// SquadMind Global Ltd. — 3D-driven single-page homepage for TanStack Router.
//
// Install:
//   npm i three @react-three/fiber @react-three/drei lucide-react
//   npm i -D @types/three
// Also needs: react 18/19, @tanstack/react-router, tailwindcss (v3 or v4).
// Contact form POSTs JSON to /api/contact (Express endpoint).

import { createFileRoute } from '@tanstack/react-router'
import { Component, Suspense, useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent, ReactNode, RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  Center,
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
  Sparkles,
  Text3D,
} from '@react-three/drei'
import * as THREE from 'three'
import {
  ArrowRight,
  ArrowUp,
  Armchair,
  Briefcase,
  CalendarDays,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Gift,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  Newspaper,
  Phone,
  X,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

const ORIGIN = 'https://squadmindglobal.com/assets/images' // swap for your own /assets once downloaded
const FONT_URL =
  'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/fonts/helvetiker_bold.typeface.json' // host locally in /public for production
const fallback = (seed: string, w = 800, h = 600) =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'subsidiaries', label: 'Subsidiaries' },
  { id: 'clientele', label: 'Clientele' },
  { id: 'projects', label: 'Projects' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
]

const SLIDES = [
  {
    eyebrow: 'We are',
    title: 'Squadmind Global Ltd.',
    lead: 'Full scale Event, Exhibition & Marketing Agency',
    sub: 'Operational in Asia, Africa & Middle East.',
    body: 'At SquadMind Global Ltd., we believe in turning possibilities into realities. Founded in 2020 and headquartered in Dhaka, Bangladesh, we are a dynamic consortium of specialized ventures, each dedicated to delivering innovative solutions across a spectrum of industries.',
  },
  {
    eyebrow: 'At SquadMind Global',
    title: 'We bring creativity, strategy and precision.',
    lead: '',
    sub: '',
    body: 'Our approach is driven by collaboration and expertise. Each arm of our organization is led by a dedicated SquadLeader, ensuring specialized focus and exceptional results in event management, exhibition organizing, interactive marketing campaign management, public relations, brand activation, production & publication, interior design, trade consultancy, and more.',
  },
  {
    eyebrow: 'What sets us apart is',
    title: 'Unwavering commitment to quality and client satisfaction.',
    lead: '',
    sub: '',
    body: 'At SquadMind Global Ltd., we believe in turning possibilities into realities. Founded in 2020 and headquartered in Dhaka, Bangladesh, we are a dynamic consortium of specialized ventures, each dedicated to delivering innovative solutions across a spectrum of industries.',
  },
  {
    eyebrow: 'Our Vision & Mission',
    title: 'Innovation that redefines success.',
    lead: 'Vision — To lead by innovation and create unparalleled solutions that redefine success for our clients.',
    sub: 'Mission — To deliver excellence through specialized services, driven by expertise and a passion for making a difference.',
    body: '',
  },
]

const WHY_US = [
  {
    title: 'Expertise in Every Sector',
    body: 'Each division of SquadMind is led by industry specialists who bring years of experience and deep insights into the projects we handle. In every segment that we work on, our expertise ensures exceptional outcomes tailored to your needs.',
  },
  {
    title: 'Client-Centric Approach',
    body: 'Your success is our priority. We listen, collaborate, and adapt to provide solutions that align perfectly with your goals and expectations in a sustainable manner.',
  },
  {
    title: 'Innovative and Strategic Solutions',
    body: 'We combine creativity with strategic thinking to craft innovative ideas that resonate with your vision and drive impactful results in your target market.',
  },
  {
    title: 'Comprehensive Services Under One Roof',
    body: 'Our multidisciplinary team offers a wide range of services, allowing you to access integrated solutions without the hassle of managing multiple vendors.',
  },
  {
    title: 'Proven Track Record',
    body: 'With a growing portfolio of more than 300 successful projects and satisfied clients, we have built a reputation for reliability, quality, and excellence in different countries.',
  },
  {
    title: 'Commitment to Excellence',
    body: 'We are driven by a passion for perfection and a commitment to delivering projects on time, within budget, and beyond expectations.',
  },
]

const SERVICES = [
  {
    icon: CalendarDays,
    title: 'Event Management',
    body: 'From small gatherings to large-scale events, we bring your ideas to life with meticulous planning, creative designs, and seamless execution. We have specific individuals for each of the segments which ensures flawless and remarkable experience.',
  },
  {
    icon: Building2,
    title: 'Exhibition Organizing & Management',
    body: 'We specialize in managing trade exhibitions that elevate your brand and connect you with your target audience. We ensure a seamless experience that maximizes engagement, fosters networking opportunities, and drives measurable business growth.',
  },
  {
    icon: Megaphone,
    title: 'Interactive Marketing Campaign',
    body: 'We develop engaging and interactive marketing campaign to bring your brand closer to your audience, leaving a lasting impression that drives loyalty. We analyze market demographics and come up with plans that fits with the audience.',
  },
  {
    icon: Briefcase,
    title: 'Business Consultancy',
    body: 'Our consultancy services provide strategic insights and expert advice to help your business navigate challenges, seize opportunities, and achieve sustainable growth.',
  },
  {
    icon: Clapperboard,
    title: 'Production Video Commercial & Documentary',
    body: 'From visual content to multimedia production, we deliver high-quality solutions that captivate audiences and amplify your message. Our creative team and crews have executed more than 100 projects over the course of 5 years.',
  },
  {
    icon: Armchair,
    title: 'Interior Design and Décor',
    body: 'Transform exhibition, personal and commercial spaces with our innovative interior design and décor solutions that blend functionality with aesthetic appeal, creating environments that inspire.',
  },
  {
    icon: Gift,
    title: 'Gift & Goodie Production',
    body: 'We have a strong sourcing capacity for gift items and our very own facility to produce fabric & leather products that can be used as promo and commercial items.',
  },
  {
    icon: Newspaper,
    title: 'Public Relations Management',
    body: 'Build your brand’s voice and connect with your audience through impactful PR strategies, media relations, and targeted communication campaigns.',
  },
]

const STATS = [
  { value: 300, suffix: '+', label: 'Projects' },
  { value: 100, suffix: '+', label: 'Brands' },
  { value: 12, suffix: '+', label: 'Countries' },
  { value: 5, suffix: '', label: 'Years of Journey' },
]

const SISTER_CONCERNS = Array.from({ length: 5 }, (_, i) => ({
  name: `Sister Concern ${i + 1}`,
  src: `${ORIGIN}/sister-concerns/sister-concern_${i + 1}.png`,
}))

const CLIENT_LOGOS = Array.from({ length: 89 }, (_, i) => ({
  name: `Client ${i + 1}`,
  src: `${ORIGIN}/clients/Logos-${i + 1}.png`,
}))

const WORK = Array.from({ length: 36 }, (_, i) => ({
  title: `Project ${i + 1}`,
  src: `${ORIGIN}/work/${i + 1}.JPG`,
}))

const POSTS = [
  { date: 'SEP 01', comments: 12, title: 'Our New Office', img: `${ORIGIN}/blog/1.jpg` },
  { date: 'SEP 12', comments: 7, title: 'An Old Men Life', img: `${ORIGIN}/blog/2.jpg` },
  { date: 'SEP 18', comments: 10, title: 'A Beach Day', img: `${ORIGIN}/blog/3.jpg` },
  { date: 'SEP 25', comments: 15, title: 'New Ad Shoot', img: `${ORIGIN}/blog/4.jpg` },
]

const MARQUEE_WORDS = [
  'Event Management',
  'Exhibitions',
  'Interactive Marketing',
  'Business Consultancy',
  'Video Production',
  'Interior Design',
  'Gifts & Goodies',
  'Public Relations',
]

const MAP_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.949940296738!2d90.39487867589783!3d23.784796887453933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c15675ee1851%3A0x46a752df774dcf7e!2sSquadMind%20Global%20Ltd.!5e0!3m2!1sen!2sbd!4v1734951916864!5m2!1sen!2sbd'

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

function Img({
  src,
  alt,
  seed,
  className,
  w = 800,
  h = 600,
}: {
  src: string
  alt: string
  seed: string
  className?: string
  w?: number
  h?: number
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={(e) => {
        const el = e.currentTarget
        if (!el.dataset.fallback) {
          el.dataset.fallback = '1'
          el.src = fallback(seed, w, h)
        }
      }}
    />
  )
}

function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return { ref, inView }
}

/** Fade + slide up when scrolled into view. */
function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.12)
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - start) / 1500, 1)
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

/** Card that tilts in 3D toward the cursor and shows a moving spotlight. */
function TiltCard({
  children,
  className = '',
  max = 10,
}: {
  children: ReactNode
  className?: string
  max?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateZ(0)`
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
  }
  const onLeave = () => {
    const el = ref.current
    if (el) el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)'
  }
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`group relative transition-transform duration-200 ease-out will-change-transform ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(320px circle at var(--mx,50%) var(--my,50%), rgba(255,106,43,0.18), transparent 60%)',
        }}
      />
      {children}
    </div>
  )
}

class WebGLBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children
  }
}

function SectionHeading({
  eyebrow,
  title,
  align = 'center',
}: {
  eyebrow: string
  title: string
  align?: 'center' | 'left'
}) {
  return (
    <Reveal className={`mb-14 ${align === 'center' ? 'text-center' : ''}`}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-orange-400">
        {eyebrow}
      </p>
      <h2 className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-6xl">
        {title}
      </h2>
    </Reveal>
  )
}

function Section({
  id,
  className = '',
  children,
}: {
  id: string
  className?: string
  children: ReactNode
}) {
  return (
    <section id={id} className={`relative scroll-mt-20 px-5 py-24 md:py-32 ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  3D: hero scene                                                            */
/* -------------------------------------------------------------------------- */

/** The big chrome-orange "S": floats, follows the mouse, and spins when clicked. */
function InteractiveS() {
  const outer = useRef<THREE.Group>(null)
  const tilt = useRef<THREE.Group>(null)
  const spin = useRef(0)
  const { viewport } = useThree()
  const wide = viewport.width > 7

  useFrame((state, dt) => {
    const g = tilt.current
    const o = outer.current
    if (!g || !o) return
    const { x, y } = state.pointer
    spin.current = THREE.MathUtils.damp(spin.current, 0, 2.2, dt)

    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, x * 0.9, 4, dt) + spin.current * dt * 6
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -y * 0.55, 4, dt)

    const baseX = wide ? viewport.width * 0.2 : 0
    const baseY = wide ? 0 : viewport.height * 0.18
    o.position.x = THREE.MathUtils.damp(o.position.x, baseX + x * 0.7, 3, dt)
    o.position.y = THREE.MathUtils.damp(o.position.y, baseY + y * 0.45, 3, dt)
  })

  return (
    <group ref={outer} scale={wide ? 1 : 0.7}>
      <Float speed={2} rotationIntensity={0.25} floatIntensity={1.4}>
        <group
          ref={tilt}
          onClick={() => (spin.current = 14)}
          onPointerOver={() => (document.body.style.cursor = 'pointer')}
          onPointerOut={() => (document.body.style.cursor = '')}
        >
          <Center>
            <Text3D
              font={FONT_URL}
              size={3.2}
              height={0.9}
              curveSegments={20}
              bevelEnabled
              bevelThickness={0.12}
              bevelSize={0.08}
              bevelSegments={8}
            >
              S
              <meshPhysicalMaterial
                color="#ff6a2b"
                metalness={0.95}
                roughness={0.14}
                clearcoat={1}
                clearcoatRoughness={0.05}
                envMapIntensity={1.6}
              />
            </Text3D>
          </Center>
        </group>
      </Float>
    </group>
  )
}

function Orbiter({
  position,
  speed = 1,
  children,
}: {
  position: [number, number, number]
  speed?: number
  children: ReactNode
}) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((_, dt) => {
    if (!ref.current) return
    ref.current.rotation.x += dt * 0.4 * speed
    ref.current.rotation.y += dt * 0.6 * speed
  })
  return (
    <Float speed={1.5 * speed} floatIntensity={2} rotationIntensity={0.6}>
      <mesh ref={ref} position={position}>
        {children}
      </mesh>
    </Float>
  )
}

/** A light that chases the cursor so the metal catches highlights as you move. */
function CursorLight() {
  const ref = useRef<THREE.PointLight>(null)
  const { viewport } = useThree()
  useFrame((state) => {
    if (!ref.current) return
    ref.current.position.x = THREE.MathUtils.lerp(
      ref.current.position.x,
      (state.pointer.x * viewport.width) / 2,
      0.12,
    )
    ref.current.position.y = THREE.MathUtils.lerp(
      ref.current.position.y,
      (state.pointer.y * viewport.height) / 2,
      0.12,
    )
  })
  return <pointLight ref={ref} position={[0, 0, 4]} intensity={60} color="#ffb48a" distance={14} />
}

function HeroScene({ eventSource }: { eventSource: RefObject<HTMLElement | null> }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      eventSource={eventSource as RefObject<HTMLElement>}
      eventPrefix="client"
      className="!absolute inset-0"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 6, 5]} intensity={1.4} />
      <CursorLight />
      <Suspense fallback={null}>
        {/* Studio lighting built from light cards — no external HDR download. */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer form="rect" intensity={4} position={[0, 5, -8]} scale={[12, 4, 1]} />
            <Lightformer form="rect" intensity={3} color="#ff8a4a" position={[-6, 1, -2]} scale={[6, 6, 1]} />
            <Lightformer form="ring" intensity={4} color="#8b5cf6" position={[5, 2, 3]} scale={5} />
            <Lightformer form="circle" intensity={2} position={[0, -4, 4]} scale={6} />
          </group>
        </Environment>

        <InteractiveS />

        <Orbiter position={[-5.2, 2.2, -2]} speed={0.8}>
          <icosahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial color="#8b5cf6" wireframe />
        </Orbiter>
        <Orbiter position={[4.8, -2.6, -1]} speed={1.1}>
          <torusGeometry args={[0.7, 0.22, 24, 64]} />
          <meshPhysicalMaterial color="#ffffff" metalness={0.9} roughness={0.2} />
        </Orbiter>
        <Orbiter position={[-3.6, -2.8, 0]} speed={0.9}>
          <octahedronGeometry args={[0.6, 0]} />
          <meshPhysicalMaterial color="#ff6a2b" metalness={0.7} roughness={0.25} />
        </Orbiter>
        <Orbiter position={[1.2, 3.2, -3]} speed={1.3}>
          <dodecahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color="#22d3ee" wireframe />
        </Orbiter>

        <Sparkles count={90} scale={[16, 9, 8]} size={3} speed={0.4} color="#ffb48a" opacity={0.8} />
      </Suspense>
    </Canvas>
  )
}

/** Small 3D band used above the contact form. */
function BlobScene() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state, dt) => {
    if (!ref.current) return
    ref.current.rotation.y += dt * 0.3
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, state.pointer.x * 1.2, 0.05)
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, state.pointer.y * 0.6, 0.05)
  })
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 4, 4]} intensity={2} color="#ffd2b8" />
      <directionalLight position={[-4, -2, 2]} intensity={1.5} color="#8b5cf6" />
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.5, 24]} />
        <MeshDistortMaterial
          color="#ff6a2b"
          distort={0.5}
          speed={2}
          roughness={0.15}
          metalness={0.6}
        />
      </mesh>
    </>
  )
}

/* -------------------------------------------------------------------------- */
/*  Header                                                                    */
/* -------------------------------------------------------------------------- */

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full border px-5 transition-all duration-300 ${
          scrolled
            ? 'border-white/10 bg-black/60 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <a href="#home" className="flex items-center gap-2">
          <Img
            src={`${ORIGIN}/squadmind_logo-sm-main.png`}
            alt="SquadMind Global"
            seed="squadmind-logo"
            w={200}
            h={60}
            className="h-9 w-auto"
          />
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-widest transition-colors ${
                active === item.id
                  ? 'bg-white text-black'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          aria-label="Toggle navigation"
          className="rounded-full p-2 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="mx-auto mt-2 max-w-7xl rounded-3xl border border-white/10 bg-black/85 p-3 backdrop-blur-xl lg:hidden">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-medium uppercase tracking-widest text-white/85 hover:bg-white/5"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const [ready, setReady] = useState(false)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = SLIDES.length

  useEffect(() => setReady(true), [])
  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 7500)
    return () => clearInterval(t)
  }, [paused, count])

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative h-[100svh] min-h-[700px] w-full overflow-hidden bg-[#05060a]"
    >
      {/* ambient gradient glows */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-violet-600/25 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full bg-orange-500/25 blur-[140px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />

      {/* 3D canvas */}
      {ready && (
        <WebGLBoundary
          fallback={
            <div className="absolute inset-0 flex items-center justify-center text-[28rem] font-black text-orange-500/20">
              S
            </div>
          }
        >
          <HeroScene eventSource={heroRef} />
        </WebGLBoundary>
      )}

      {/* copy */}
      <div
        className="pointer-events-none relative z-10 mx-auto flex h-full max-w-7xl items-center px-5 pt-20"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative w-full max-w-2xl lg:w-1/2">
          {SLIDES.map((s, i) => (
            <div
              key={s.title}
              aria-hidden={i !== index}
              className={`transition-all duration-700 ${
                i === index
                  ? 'relative translate-y-0 opacity-100'
                  : 'pointer-events-none absolute inset-x-0 top-0 translate-y-6 opacity-0'
              }`}
            >
              <p className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-orange-400">
                <span className="h-px w-10 bg-orange-400" />
                {s.eyebrow}
              </p>
              <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl">
                {s.title}
              </h1>
              {s.lead && (
                <p className="mt-5 text-lg font-medium text-white/90 md:text-xl">{s.lead}</p>
              )}
              {s.sub && <p className="mt-2 text-base text-orange-300">{s.sub}</p>}
              {s.body && (
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/60 md:text-base">
                  {s.body}
                </p>
              )}
            </div>
          ))}

          <div className="pointer-events-auto mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#about"
              className="group inline-flex items-center gap-2 rounded-full bg-orange-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_40px_-8px_rgba(255,106,43,0.9)] transition hover:bg-orange-400"
            >
              Learn More
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
            >
              Get in Touch
            </a>
          </div>

          <div className="pointer-events-auto mt-10 flex items-center gap-4">
            <button
              aria-label="Previous slide"
              onClick={() => setIndex((index - 1 + count) % count)}
              className="rounded-full border border-white/20 p-2 text-white/80 transition hover:bg-white hover:text-black"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-10 bg-orange-500' : 'w-4 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
            <button
              aria-label="Next slide"
              onClick={() => setIndex((index + 1) % count)}
              className="rounded-full border border-white/20 p-2 text-white/80 transition hover:bg-white hover:text-black"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-white/40">
        <span>Move your mouse · Click the S</span>
        <ChevronDown size={16} className="animate-bounce" />
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Marquee strip                                                             */
/* -------------------------------------------------------------------------- */

function MarqueeStrip() {
  const words = [...MARQUEE_WORDS, ...MARQUEE_WORDS]
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#05060a] py-6">
      <div className="flex w-max animate-[sm-marquee_40s_linear_infinite] gap-10 whitespace-nowrap">
        {words.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-10 text-3xl font-bold uppercase tracking-tight text-transparent md:text-5xl [-webkit-text-stroke:1px_rgba(255,255,255,0.35)]"
          >
            {w}
            <span className="text-orange-500 [-webkit-text-stroke:0]">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  About                                                                     */
/* -------------------------------------------------------------------------- */

function About() {
  const [open, setOpen] = useState(0)
  return (
    <Section id="about" className="bg-[#05060a]">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Who we are" title="Why Choose Us" align="left" />
          <div className="space-y-3">
            {WHY_US.map((item, i) => (
              <Reveal key={item.title} delay={i * 60}>
                <div
                  className={`rounded-2xl border transition-colors ${
                    open === i
                      ? 'border-orange-500/50 bg-orange-500/[0.06]'
                      : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                  }`}
                >
                  <button
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    onClick={() => setOpen(open === i ? -1 : i)}
                    aria-expanded={open === i}
                  >
                    <span className="flex items-center gap-4 font-semibold text-white">
                      <span className="font-mono text-xs text-orange-400">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {item.title}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-white/50 transition-transform ${
                        open === i ? 'rotate-180 text-orange-400' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <p className="overflow-hidden px-5 pl-14 text-sm leading-relaxed text-white/60">
                      <span className="block pb-5">{item.body}</span>
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <TiltCard max={8} className="rounded-3xl">
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-orange-500/60 via-transparent to-violet-500/60" />
            <Img
              src={`${ORIGIN}/about.png`}
              alt="About SquadMind"
              seed="squadmind-about"
              w={900}
              h={800}
              className="relative aspect-[4/4.2] w-full rounded-3xl bg-[#0b0d14] object-cover"
            />
          </TiltCard>
        </Reveal>
      </div>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Services                                                                  */
/* -------------------------------------------------------------------------- */

function Services() {
  return (
    <Section id="services" className="bg-[#07080d]">
      <SectionHeading eyebrow="We are passionate about" title="Our Services" />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map(({ icon: Icon, title, body }, i) => (
          <Reveal key={title} delay={(i % 4) * 80}>
            <TiltCard className="h-full rounded-3xl">
              <article className="relative flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur transition-colors group-hover:border-orange-500/40">
                <div
                  className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-lg shadow-orange-500/30"
                  style={{ transform: 'translateZ(40px)' }}
                >
                  <Icon size={26} />
                </div>
                <span className="mb-2 font-mono text-xs text-white/30">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mb-3 text-lg font-bold leading-snug text-white">{title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-white/60">{body}</p>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400 transition hover:gap-3"
                >
                  More <ArrowRight size={14} />
                </a>
              </article>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Stats                                                                     */
/* -------------------------------------------------------------------------- */

function Stats() {
  return (
    <section className="relative overflow-hidden bg-[#05060a] px-5 py-20">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/10 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 100} className="text-center">
            <div className="bg-gradient-to-b from-white to-orange-300 bg-clip-text text-6xl font-extrabold text-transparent md:text-7xl">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-3 text-xs uppercase tracking-[0.3em] text-white/50">
              {s.label}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Subsidiaries                                                              */
/* -------------------------------------------------------------------------- */

function Subsidiaries() {
  return (
    <Section id="subsidiaries" className="bg-[#07080d]">
      <SectionHeading eyebrow="Subsidiaries" title="Our Sister Concerns" />
      <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
        {SISTER_CONCERNS.map((s, i) => (
          <Reveal key={s.src} delay={i * 80}>
            <TiltCard max={14} className="rounded-3xl">
              <div className="flex aspect-[4/3] items-center justify-center rounded-3xl border border-white/10 bg-white p-6">
                <Img
                  src={s.src}
                  alt={s.name}
                  seed={`sister-${i}`}
                  w={300}
                  h={220}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Clientele (infinite marquee rows)                                         */
/* -------------------------------------------------------------------------- */

function LogoRow({
  logos,
  reverse = false,
  offset,
}: {
  logos: typeof CLIENT_LOGOS
  reverse?: boolean
  offset: number
}) {
  const doubled = [...logos, ...logos]
  return (
    <div className="group relative overflow-hidden">
      <div
        className={`flex w-max gap-4 group-hover:[animation-play-state:paused] ${
          reverse
            ? 'animate-[sm-marquee-rev_70s_linear_infinite]'
            : 'animate-[sm-marquee_70s_linear_infinite]'
        }`}
      >
        {doubled.map((c, i) => (
          <div
            key={`${c.src}-${i}`}
            className="flex h-24 w-40 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white p-4 opacity-80 transition hover:opacity-100"
          >
            <Img
              src={c.src}
              alt={c.name}
              seed={`client-${offset + (i % logos.length)}`}
              w={240}
              h={160}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function Clientele() {
  const third = Math.ceil(CLIENT_LOGOS.length / 3)
  const rows = [
    CLIENT_LOGOS.slice(0, third),
    CLIENT_LOGOS.slice(third, third * 2),
    CLIENT_LOGOS.slice(third * 2),
  ]
  return (
    <Section id="clientele" className="overflow-hidden bg-[#05060a]">
      <SectionHeading eyebrow="Clientele" title="Our Loving Clients" />
      <div className="relative -mx-5 space-y-4 md:-mx-[calc((100vw-80rem)/2)]">
        <LogoRow logos={rows[0]} offset={0} />
        <LogoRow logos={rows[1]} reverse offset={third} />
        <LogoRow logos={rows[2]} offset={third * 2} />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#05060a] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#05060a] to-transparent" />
      </div>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Projects                                                                  */
/* -------------------------------------------------------------------------- */

function Projects() {
  const [visible, setVisible] = useState(12)
  const [lightbox, setLightbox] = useState<number | null>(null)

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') setLightbox((i) => (i === null ? i : (i + 1) % WORK.length))
      if (e.key === 'ArrowLeft')
        setLightbox((i) => (i === null ? i : (i - 1 + WORK.length) % WORK.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  return (
    <Section id="projects" className="bg-[#07080d]">
      <SectionHeading eyebrow="Whom we changed" title="Our Portfolio" />

      <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {WORK.slice(0, visible).map((w, i) => (
          <TiltCard key={w.src} max={6} className="break-inside-avoid rounded-2xl">
            <button
              onClick={() => setLightbox(i)}
              className="relative block w-full overflow-hidden rounded-2xl"
            >
              <Img
                src={w.src}
                alt={w.title}
                seed={`work-${i}`}
                w={700}
                h={i % 3 === 0 ? 900 : 600}
                className="w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-transparent opacity-0 transition group-hover:opacity-100">
                <span className="p-4 text-sm font-semibold text-white">{w.title}</span>
              </div>
            </button>
          </TiltCard>
        ))}
      </div>

      {visible < WORK.length && (
        <div className="mt-12 text-center">
          <button
            onClick={() => setVisible((v) => Math.min(v + 12, WORK.length))}
            className="rounded-full border border-white/20 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-black"
          >
            Load more
          </button>
        </div>
      )}

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            aria-label="Close"
            className="absolute right-5 top-5 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={() => setLightbox(null)}
          >
            <X />
          </button>
          <button
            aria-label="Previous"
            className="absolute left-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation()
              setLightbox((lightbox - 1 + WORK.length) % WORK.length)
            }}
          >
            <ChevronLeft />
          </button>
          <Img
            src={WORK[lightbox].src}
            alt={WORK[lightbox].title}
            seed={`work-${lightbox}`}
            w={1400}
            h={900}
            className="max-h-[88vh] max-w-full rounded-xl object-contain"
          />
          <button
            aria-label="Next"
            className="absolute right-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation()
              setLightbox((lightbox + 1) % WORK.length)
            }}
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Blog                                                                      */
/* -------------------------------------------------------------------------- */

function Blog() {
  return (
    <Section id="blog" className="bg-[#05060a]">
      <SectionHeading eyebrow="What we musing on" title="Our Blog" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {POSTS.map((p, i) => (
          <Reveal key={p.title} delay={i * 80}>
            <TiltCard className="h-full rounded-3xl">
              <article className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Img
                    src={p.img}
                    alt={p.title}
                    seed={`blog-${i}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-[11px] font-bold tracking-wide text-white">
                    {p.date}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-2 text-xs text-white/45">
                    Posted by Admin · {p.comments} comments
                  </div>
                  <h3 className="mb-4 text-lg font-bold text-white">{p.title}</h3>
                  {/* Swap for <Link to="/blog/$slug"> once blog routes exist */}
                  <a
                    href="#blog"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400 transition hover:gap-3"
                  >
                    Read More <ArrowRight size={14} />
                  </a>
                </div>
              </article>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Contact                                                                   */
/* -------------------------------------------------------------------------- */

type FormState = { name: string; email: string; phone: string; message: string }
const EMPTY: FormState = { name: '', email: '', phone: '', message: '' }

function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])

  const set =
    (k: keyof FormState) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }))

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setForm(EMPTY)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const inputCls =
    'w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3.5 text-white placeholder:text-white/35 outline-none transition focus:border-orange-500 focus:bg-white/[0.08]'

  const info = [
    {
      icon: MapPin,
      title: 'Our Address',
      lines: [
        'Squadmind HQ., House 191, Road 1, Wing B3, Mohakhali New DOHS, Dhaka-1206. Bangladesh',
      ],
    },
    {
      icon: Phone,
      title: 'Call Us',
      lines: ['+88 01678 136798', '+88 01844 610631', '(Direct Call & Whatsapp)'],
    },
    {
      icon: Mail,
      title: 'Email Us',
      lines: ['info@squadmindglobal.com', 'marketing@squadmindglobal.com'],
    },
  ]

  return (
    <Section id="contact" className="overflow-hidden bg-[#07080d]">
      {/* 3D blob backdrop */}
      <div className="pointer-events-none absolute -right-32 top-10 h-[420px] w-[420px] opacity-80 md:h-[560px] md:w-[560px]">
        {ready && (
          <WebGLBoundary>
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
              <BlobScene />
            </Canvas>
          </WebGLBoundary>
        )}
      </div>

      <SectionHeading eyebrow="Get in touch" title="Contact Us" />

      <div className="relative grid gap-10 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {info.map(({ icon: Icon, title, lines }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-white">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="mb-1 font-bold text-white">{title}</h3>
                  {lines.map((l) => (
                    <p key={l} className="text-sm text-white/60">
                      {l}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="lg:col-span-3">
          <form
            onSubmit={onSubmit}
            className="space-y-4 rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl md:p-8"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <input
                required
                placeholder="Your name"
                value={form.name}
                onChange={set('name')}
                className={inputCls}
              />
              <input
                required
                type="email"
                placeholder="Email address"
                value={form.email}
                onChange={set('email')}
                className={inputCls}
              />
            </div>
            <input
              placeholder="Phone number"
              value={form.phone}
              onChange={set('phone')}
              className={inputCls}
            />
            <textarea
              required
              rows={6}
              placeholder="How can we help?"
              value={form.message}
              onChange={set('message')}
              className={inputCls}
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="rounded-full bg-orange-500 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_40px_-8px_rgba(255,106,43,0.9)] transition hover:bg-orange-400 disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Submit Contact'}
            </button>
            {status === 'sent' && (
              <p className="text-sm font-medium text-emerald-400">
                Thanks! We’ve received your message and will get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="text-sm font-medium text-red-400">
                Something went wrong. Please try again or email us directly.
              </p>
            )}
          </form>
        </Reveal>
      </div>

      <Reveal className="relative mt-14">
        <div className="overflow-hidden rounded-3xl border border-white/10">
          <iframe
            title="SquadMind Global Ltd. location"
            src={MAP_SRC}
            className="h-[380px] w-full [filter:invert(92%)_hue-rotate(180deg)_grayscale(30%)]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </Reveal>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/*  Footer, back-to-top, cursor glow                                          */
/* -------------------------------------------------------------------------- */

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05060a] px-5 py-12 text-white/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <Img
            src={`${ORIGIN}/squadmind_logo-sm-main.png`}
            alt="SquadMind Global"
            seed="squadmind-logo"
            w={200}
            h={60}
            className="mx-auto mb-3 h-10 w-auto md:mx-0"
          />
          <p className="text-sm">© {new Date().getFullYear()} SquadMind Global. All rights reserved.</p>
        </div>
        <div className="text-center">
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-white">
            Connect With Us
          </h4>
          <div className="flex justify-center gap-3">
            <a
              href="https://www.facebook.com/squadmindglobal"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 font-bold transition hover:bg-orange-500 hover:text-white"
            >
              f
            </a>
            <a
              href="https://www.linkedin.com/company/squadmindglobal"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm font-bold transition hover:bg-orange-500 hover:text-white"
            >
              in
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (!show) return null
  return (
    <a
      href="#home"
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 rounded-full bg-orange-500 p-3 text-white shadow-lg shadow-orange-500/40 transition hover:scale-110"
    >
      <ArrowUp size={20} />
    </a>
  )
}

/** Soft orange glow that trails the cursor across the whole page. */
function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    let x = 0
    let y = 0
    let cx = 0
    let cy = 0
    let raf = 0
    const move = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
    }
    const loop = () => {
      cx += (x - cx) * 0.12
      cy += (y - cy) * 0.12
      if (ref.current) ref.current.style.transform = `translate(${cx - 200}px, ${cy - 200}px)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', move)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 top-0 z-30 h-[400px] w-[400px] rounded-full bg-orange-500/[0.07] blur-3xl"
    />
  )
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

function HomePage() {
  useEffect(() => {
    document.title = 'SquadMind Global Ltd | Event, Exhibition & Marketing Agency'
    const prev = document.documentElement.style.scrollBehavior
    document.documentElement.style.scrollBehavior = 'smooth'
    return () => {
      document.documentElement.style.scrollBehavior = prev
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#05060a] font-sans antialiased selection:bg-orange-500 selection:text-white">
      {/* keyframes used by the marquees */}
      <style>{`
        @keyframes sm-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        @keyframes sm-marquee-rev { from { transform: translateX(-50%) } to { transform: translateX(0) } }
        @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
      `}</style>

      <CursorGlow />
      <Header />
      <main>
        <Hero />
        <MarqueeStrip />
        <About />
        <Services />
        <Stats />
        <Subsidiaries />
        <Clientele />
        <Projects />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
