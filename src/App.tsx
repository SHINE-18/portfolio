import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

const NAME = 'Shine Gamit'
const ROLE = 'Industrial Designer'

type WorkCategory = 'All' | 'Product' | 'Digital' | 'Visual'

interface WorkItem {
  title: string
  tags: string
  category: Exclude<WorkCategory, 'All'>
  img: string
  year: string
  summary: string
}

const works: WorkItem[] = [
  {
    title: 'Musync',
    tags: 'UI/UX · App Design',
    category: 'Digital',
    img: '/img/musync.png',
    year: '2025',
    summary: 'Social music listening interface focused on shared queues, tactile playback controls, and minimal distraction.',
  },
  {
    title: 'Trace',
    tags: 'Product Design',
    category: 'Product',
    img: '/img/trace.png',
    year: '2025',
    summary: 'Precision hardware concept engineered around clean surface transitions, tactile feedback, and compact portability.',
  },
  {
    title: 'Ghoomi',
    tags: 'Lamp Design',
    category: 'Product',
    img: '/img/ghoomi.png',
    year: '2024',
    summary: 'Sculptural ambient luminaire balancing diffused warm illumination with a grounded rotational silhouette.',
  },
  {
    title: 'Sprout',
    tags: 'Concept · Branding',
    category: 'Digital',
    img: '/img/sprout.jpg',
    year: '2024',
    summary: 'Cohesive product identity and launch visual system crafted for an early-stage hardware-meets-software concept.',
  },
  {
    title: 'Trophy Design',
    tags: 'Industrial Project',
    category: 'Product',
    img: '/img/trophy.jpg',
    year: '2023',
    summary: 'Bespoke ceremonial trophy form developed from initial volumetric sketches through fabrication-ready CAD geometry.',
  },
  {
    title: 'Teenage Engineering',
    tags: 'Visualization',
    category: 'Visual',
    img: '/img/te.jpg',
    year: '2023',
    summary: 'Photorealistic material study and studio lighting visualization celebrating anodized aluminum and modular detail.',
  },
]

const tools = [
  { id: 'ps', label: 'Adobe Photoshop' },
  { id: 'c4d', label: 'Cinema 4D' },
  { id: 'rhino', label: 'Rhino 3D' },
  { id: 'sw', label: 'SolidWorks' },
  { id: 'pr', label: 'Premiere Pro' },
  { id: 'blender', label: 'Blender' },
  { id: 'framer', label: 'Framer' },
  { id: 'unreal', label: 'Unreal Engine' },
  { id: 'figma', label: 'Figma' },
]

const testimonials = [
  {
    quote:
      'As a communication designer, I collaborated closely with Shine and was impressed by the ability to visualize complex concepts with clarity and creativity. Attention to detail, technical skill, and strong design sense made our work seamless and impactful.',
    name: 'Anuj',
    role: 'Communication Designer',
  },
  {
    quote:
      'Shine turned a rough brief into a product we were proud to put in front of customers. Every decision was considered, and every revision made it better.',
    name: 'Meera',
    role: 'Startup Founder',
  },
  {
    quote:
      'Rare to find someone who thinks in form, function and story at once. The renders alone changed how our team talked about the product.',
    name: 'Rohan',
    role: 'Creative Director',
  },
  {
    quote:
      'Calm, precise and fast. Shine delivered a complete concept package that went straight into prototyping.',
    name: 'Priya',
    role: 'Brand Manager',
  },
]

const clients = [
  ['TECHUNREAL', '2022'],
  ['ASTEC', '2022'],
  ['ALLTECH', '2025'],
  ['SPARSH CO.', '2025'],
  ['UBERBILT', '2025'],
]

const steps = [
  ['Discovery & Insight', 'I start by understanding your world: your audience, your goals, and the challenges behind them.'],
  ['Structure & Strategy', 'User flows, content direction, and the overall framework. This is where ideas take shape.'],
  ['Design & Build', 'I explore visuals and layouts that elevate your brand while staying aligned with your goals.'],
  ['Refine & Finalize', 'This final phase ensures your project feels cohesive, intuitive, and ready for real-world use.'],
]

const stats = [
  [40, '+', 'Projects Completed'],
  [12, '+', 'Recognitions'],
  [5, '+', 'Years of Experience'],
  [98, '%', 'Happy Clients'],
] as const

const VIDEO = 'https://framerusercontent.com/assets/SChtg0kBf3r9O4lWGZDZMVzm7s.mp4'

const faqs = [
  {
    q: 'Can you help me visualize my product idea from scratch?',
    a: 'Absolutely. Every project begins with a conversation about your goals, timeline and budget, then I tailor the process from early sketches to manufacturable 3D concepts.',
  },
  {
    q: 'What tools do you use for design and rendering?',
    a: 'I work across Rhino, SolidWorks, Blender, Cinema 4D, Unreal Engine, Figma, Framer, Photoshop, and Premiere Pro depending on whether the deliverable is physical, digital, or motion.',
  },
  {
    q: 'How involved can I be during the design process?',
    a: 'You are involved at every milestone—from discovery and strategy through concept reviews, 3D renders, and final refinement.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'Most concept-to-visualisation sprints take 2–4 weeks, while full industrial design or multi-screen digital products typically span 4–8 weeks.',
  },
  {
    q: 'Can you help with investor or pitch deck visuals?',
    a: 'Yes. High-clarity product renders, exploded views, and motion sequences are a core part of helping founders communicate their vision to investors.',
  },
  {
    q: 'What if I need changes after the final delivery?',
    a: 'Each engagement includes structured revision rounds, and I remain available for follow-on iterations, manufacturing handoff tweaks, or new feature extensions.',
  },
]

/* 4-column desktop / 2-column mobile vertical architectural grid hairlines */
function GridRails({ light = false }: { light?: boolean }) {
  const line = light ? 'bg-black/[0.09]' : 'bg-white/[0.09]'
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <span className={`absolute inset-y-0 left-0 w-px ${line}`} />
      <span className={`hidden md:block absolute inset-y-0 left-1/4 w-px ${line}`} />
      <span className={`absolute inset-y-0 left-1/2 w-px ${line}`} />
      <span className={`hidden md:block absolute inset-y-0 left-3/4 w-px ${line}`} />
      <span className={`absolute inset-y-0 right-0 w-px ${line}`} />
    </div>
  )
}

/* Crisp + registration crosshair placed exactly on grid intersections */
function Crosshair({ className = '', light = false }: { className?: string; light?: boolean }) {
  const line = light ? 'bg-black/75' : 'bg-white/80'
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-30 size-[11px] -translate-x-1/2 -translate-y-1/2 ${className}`}
    >
      <span className={`absolute top-1/2 left-0 h-px w-full -translate-y-1/2 ${line}`} />
      <span className={`absolute top-0 left-1/2 h-full w-px -translate-x-1/2 ${line}`} />
    </span>
  )
}

/* Empty horizontal breathing strip showing the continuous 4-column grid lines */
function GridSpacer({
  heightClass = 'h-12 md:h-20',
  crosshairs = false,
}: {
  heightClass?: string
  crosshairs?: boolean
}) {
  return (
    <div className="border-b border-white/[0.1] px-4 sm:px-6 md:px-10">
      <div className={`relative mx-auto max-w-[1440px] ${heightClass}`}>
        <GridRails />
        {crosshairs && (
          <>
            <Crosshair className="top-full left-0" />
            <Crosshair className="top-full left-full" />
          </>
        )}
      </div>
    </div>
  )
}

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, seen] as const
}

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [ref, seen] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${seen ? 'in' : ''} ${className}`}>
      {children}
    </div>
  )
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(to)
      return
    }
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - t0) / 1400, 1)
      setN(Math.round((1 - Math.pow(1 - p, 3)) * to))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to])
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

function Preloader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0)
  const [out, setOut] = useState(false)
  const [gone, setGone] = useState(false)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onDone()
      setGone(true)
      return
    }
    document.body.style.overflow = 'hidden'
    const t0 = performance.now()
    let raf = 0
    let doneTimer = 0
    let removeTimer = 0
    const tick = (t: number) => {
      const p = Math.min((t - t0) / 1200, 1)
      setN(Math.round((1 - Math.pow(1 - p, 2)) * 100))
      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        doneTimer = window.setTimeout(() => {
          setOut(true)
          onDone()
          removeTimer = window.setTimeout(() => {
            setGone(true)
            document.body.style.overflow = ''
          }, 950)
        }, 120)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(doneTimer)
      clearTimeout(removeTimer)
      document.body.style.overflow = ''
    }
  }, [onDone])
  if (gone) return null
  return (
    <div className={`preloader fixed inset-0 z-[100] flex items-center justify-center bg-white text-black ${out ? 'done' : ''}`}>
      <div className="go text-5xl font-semibold tracking-tighter md:text-8xl">
        {'Portfolio'.split('').map((c, i) => (
          <span key={i} className="mask">
            <span className="rise" style={{ transitionDelay: `${i * 45}ms` }}>
              {c}
            </span>
          </span>
        ))}
      </div>
      <div className="absolute right-6 bottom-6 font-mono text-sm tabular-nums md:right-10 md:bottom-8">
        {String(n).padStart(3, '0')}
      </div>
      <div className="absolute bottom-6 left-6 font-mono text-xs tracking-widest uppercase md:left-10 md:bottom-8">
        {NAME}
      </div>
    </div>
  )
}

function Words({ text, className = '' }: { text: string; className?: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>()
  return (
    <span ref={ref} className={`${seen ? 'go' : ''} ${className}`}>
      {text.split(/(\n)/).map((line, li) =>
        line === '\n' ? (
          <br key={li} />
        ) : (
          line.split(' ').map((w, wi) => (
            <span key={`${li}-${wi}`}>
              <span className="mask">
                <span className="rise" style={{ transitionDelay: `${(li * 3 + wi) * 65}ms` }}>
                  {w}
                </span>
              </span>{' '}
            </span>
          ))
        ),
      )}
    </span>
  )
}

function ScrollBar() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const f = () => {
      const h = document.documentElement.scrollHeight - innerHeight
      if (ref.current) ref.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`
    }
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  return <div ref={ref} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-white" />
}

function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  useEffect(() => {
    if (!matchMedia('(hover: hover)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0
    const move = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      const t = (e.target as HTMLElement).closest('[data-cursor]')
      setLabel(t ? (t.getAttribute('data-cursor') ?? '') : '')
    }
    const loop = () => {
      cx += (x - cx) * 0.16
      cy += (y - cy) * 0.16
      if (ref.current) ref.current.style.transform = `translate(${cx}px, ${cy}px)`
      raf = requestAnimationFrame(loop)
    }
    addEventListener('mousemove', move)
    raf = requestAnimationFrame(loop)
    return () => {
      removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div ref={ref} className="pointer-events-none fixed top-0 left-0 z-[70] hidden md:block">
      <div
        className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full bg-white font-mono text-[11px] tracking-widest text-black uppercase mix-blend-difference transition-all duration-300 ${
          label ? 'size-24 opacity-100' : 'size-3 opacity-80'
        }`}
      >
        {label}
      </div>
    </div>
  )
}

function ClipImg({
  src,
  alt,
  className,
  eager = false,
}: {
  src: string
  alt: string
  className: string
  eager?: boolean
}) {
  const [ref, seen] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={seen ? 'go size-full' : 'size-full'}>
      <div className="clip-img size-full">
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          className={className}
        />
      </div>
    </div>
  )
}

function Label({ children, count, light = false }: { children: ReactNode; count?: string; light?: boolean }) {
  return (
    <div
      className={`flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] uppercase ${
        light ? 'text-neutral-600' : 'text-neutral-400'
      }`}
    >
      <span className={`size-1.5 rounded-full ${light ? 'bg-black' : 'bg-white'}`} />
      <span>{children}</span>
      {count && <span className={light ? 'text-neutral-400' : 'text-neutral-600'}>({count})</span>}
    </div>
  )
}

function Button({ children, href = '#contact', dark = false }: { children: ReactNode; href?: string; dark?: boolean }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ${
        dark ? 'bg-[#0e0e0e] text-white hover:bg-neutral-800' : 'btn-fill bg-white text-black'
      }`}
    >
      {children}
      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
    </a>
  )
}

function Nav({ ready }: { ready: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/[0.1] px-4 transition-all duration-500 sm:px-6 md:px-10 ${
        scrolled || menuOpen ? 'bg-[#0e0e0e]/90 backdrop-blur-md' : 'bg-[#0e0e0e]/60 backdrop-blur-sm'
      } ${ready ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}
    >
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-2 items-center md:grid-cols-4">
        <GridRails />
        <Crosshair className="top-full left-0" />
        <Crosshair className="top-full left-full" />

        <div className="relative z-20 flex items-center px-4 py-4 md:px-7 md:py-5">
          <a href="#home" className="text-base leading-none font-semibold tracking-tight md:text-lg">
            Shine
            <br />
            Gamit
          </a>
        </div>

        <nav className="relative z-20 hidden items-center justify-center gap-8 px-4 font-mono text-xs tracking-widest uppercase md:col-span-2 md:flex">
          {['Home', 'About', 'Works', 'Contact'].map((l) => (
            <a key={l} href={`#${l === 'Home' ? 'home' : l.toLowerCase()}`} className="text-neutral-400 transition-colors hover:text-white">
              <span className="roll">
                <span>{l}</span>
                <span>{l}</span>
              </span>
            </a>
          ))}
        </nav>

        <div className="relative z-20 flex items-center justify-end gap-2 px-4 py-3 md:px-7 md:py-4">
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex items-center justify-center border border-white/20 px-3 py-2 font-mono text-[11px] tracking-widest text-neutral-300 uppercase transition hover:border-white hover:text-white md:hidden"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <span className="hidden sm:inline-flex">
            <Button>Book a Call</Button>
          </span>
        </div>
      </div>

      {menuOpen && (
        <div className="relative mx-auto grid max-w-[1440px] grid-cols-2 border-t border-white/[0.1] md:hidden">
          <GridRails />
          {['Home', 'About', 'Works', 'Contact'].map((l) => (
            <a
              key={l}
              href={`#${l === 'Home' ? 'home' : l.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="relative z-20 border-b border-white/[0.08] px-4 py-4 font-mono text-xs tracking-widest text-neutral-300 uppercase transition hover:text-white"
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

function Hero({ ready }: { ready: boolean }) {
  const info = [
    ['Location', 'Ahmedabad, Gujarat'],
    ['Field', 'Design & Development'],
    ['Approach', 'Less but Better'],
    ['Clients', 'Startups & Creative Brands'],
  ]
  const imgRef = useRef<HTMLDivElement>(null)
  const lRef = useRef<HTMLSpanElement>(null)
  const rRef = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const f = () => {
      const y = Math.min(scrollY, innerHeight)
      if (imgRef.current) imgRef.current.style.transform = `translateY(${y * 0.08}px) scale(${1 + y * 0.00015})`
      if (lRef.current) lRef.current.style.transform = `translateX(${-y * 0.2}px)`
      if (rRef.current) rRef.current.style.transform = `translateX(${y * 0.2}px)`
    }
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  const letters = (w: string, off: number) =>
    w.split('').map((c, i) => (
      <span key={i} className="mask">
        <span className="rise" style={{ transitionDelay: `${off + i * 65}ms` }}>
          {c}
        </span>
      </span>
    ))
  return (
    <section id="home" className={`relative pt-[73px] md:pt-[81px] ${ready ? 'go' : ''}`}>
      {/* Hero Top Status + Portrait Stage */}
      <div className="border-b border-white/[0.1] px-4 sm:px-6 md:px-10">
        <div className="relative mx-auto max-w-[1440px]">
          <GridRails />
          <Crosshair className="top-full left-0" />
          <Crosshair className="top-full left-full" />

          {/* Status Strip aligned to the 4 columns */}
          <div className="relative z-20 grid grid-cols-2 border-b border-white/[0.08] md:grid-cols-4">
            <div className="fade-up px-4 py-4 font-mono text-[11px] tracking-widest uppercase md:px-7" style={{ animationDelay: '700ms' }}>
              <span>Portfolio</span>
              <span className="ml-3 text-neutral-500">© 2025</span>
            </div>
            <div
              className="fade-up hidden items-center px-7 py-4 font-mono text-[11px] tracking-widest text-neutral-500 uppercase md:col-span-2 md:flex"
              style={{ animationDelay: '760ms' }}
            >
              Physical & Digital Product Design
            </div>
            <div
              className="fade-up px-4 py-4 text-right font-mono text-[11px] tracking-widest text-neutral-300 uppercase md:px-7"
              style={{ animationDelay: '820ms' }}
            >
              {ROLE}
            </div>
          </div>

          {/* Center Display Stage */}
          <div className="relative flex min-h-[60vh] items-center justify-center overflow-hidden px-4 py-12 md:min-h-[68vh] md:px-7 md:py-16">
            <h1 className="pointer-events-none absolute inset-x-4 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center text-[23vw] leading-[0.8] font-semibold tracking-tighter text-white select-none md:inset-x-7 md:flex-row md:justify-between md:text-[13.5vw]">
              <span ref={lRef}>{letters('SHINE', 220)}</span>
              <span ref={rRef}>{letters('GAMIT', 420)}</span>
            </h1>

            <div
              ref={imgRef}
              className="relative z-20 border border-white/[0.16] bg-[#0e0e0e] p-2 will-change-transform md:p-2.5"
            >
              <Crosshair className="top-0 left-0" />
              <Crosshair className="top-0 left-full" />
              <Crosshair className="top-full left-0" />
              <Crosshair className="top-full left-full" />
              <div className="clip-img aspect-[3/4] w-[min(70vw,310px)] md:w-[min(27vw,380px)]" style={{ transitionDelay: '180ms' }}>
                <img
                  src="/img/hero.jpg"
                  alt="Shine Gamit portrait"
                  loading="eager"
                  fetchPriority="high"
                  className="size-full object-cover object-top grayscale-[15%]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Breathing grid row matching reference layout */}
      <GridSpacer heightClass="h-10 md:h-16" />

      {/* 4-Column Metadata Strip with corner + intersection crosshairs */}
      <div className="border-b border-white/[0.1] px-4 sm:px-6 md:px-10">
        <div className="relative mx-auto max-w-[1440px]">
          <GridRails />
          <Crosshair className="top-0 left-0" />
          <Crosshair className="top-0 left-full" />
          <Crosshair className="top-full left-0" />
          <Crosshair className="top-full left-full" />

          <div className="relative z-20 grid grid-cols-2 md:grid-cols-4">
            {info.map(([k, v], i) => (
              <div
                key={k}
                className={`fade-up px-4 py-5 md:px-7 md:py-6 ${i < 2 ? 'border-b border-white/[0.08] md:border-b-0' : ''}`}
                style={{ animationDelay: `${860 + i * 100}ms` }}
              >
                <div className="font-mono text-[11px] tracking-[0.16em] text-neutral-500 uppercase">{k}</div>
                <div className="mt-1.5 font-mono text-xs tracking-wide text-white uppercase md:text-[13px]">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Tools() {
  const row = [...tools, ...tools]
  return (
    <section className="border-b border-white/[0.1] px-4 sm:px-6 md:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <GridRails />
        <Crosshair className="top-full left-0" />
        <Crosshair className="top-full left-full" />

        <div className="relative z-20 grid grid-cols-2 border-b border-white/[0.08] md:grid-cols-4">
          <div className="px-4 py-3 md:px-7">
            <Label count={String(tools.length).padStart(2, '0')}>Tools & Stack</Label>
          </div>
          <div className="hidden items-center justify-end px-7 py-3 font-mono text-[11px] tracking-widest text-neutral-500 uppercase md:col-span-3 md:flex">
            CAD · Visualization · Interface
          </div>
        </div>

        <div className="relative z-20 overflow-hidden py-7 md:py-9">
          <div className="marquee flex w-max gap-16 pr-16">
            {row.map((t, i) => (
              <img
                key={`${t.id}-${i}`}
                src={`/img/tool-${t.id}.png`}
                alt={t.label}
                loading="lazy"
                className="size-12 rounded-xl object-cover opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 md:size-14"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about">
      <GridSpacer heightClass="h-12 md:h-20" />

      <div className="border-b border-white/[0.1] px-4 sm:px-6 md:px-10">
        <div className="relative mx-auto max-w-[1440px]">
          <GridRails />
          <Crosshair className="top-0 left-0" />
          <Crosshair className="top-0 left-full" />
          <Crosshair className="top-full left-0" />
          <Crosshair className="top-full left-full" />

          <div className="relative z-20 grid grid-cols-2 md:grid-cols-4">
            {/* Columns 1–2: About Copy & Two-Tone Display Typography */}
            <div className="col-span-2 flex flex-col justify-between gap-10 px-4 py-12 md:px-7 md:py-20">
              <Reveal>
                <Label>About</Label>
                <h2 className="mt-6 text-4xl leading-[0.98] font-semibold tracking-tight uppercase md:text-6xl">
                  <Words text={NAME.toUpperCase()} />
                </h2>
                <p className="mt-6 text-2xl leading-[1.08] font-semibold tracking-tight uppercase md:text-4xl">
                  <span className="text-white">Freelance Creative Professional </span>
                  <span className="text-neutral-500">Based in Ahmedabad, Gujarat.</span>
                </p>
              </Reveal>

              <Reveal delay={120} className="space-y-4">
                <p className="max-w-[60ch] text-base leading-relaxed text-neutral-300 md:text-lg">
                  Industrial designer in Ahmedabad, designing products from sketch to manufacturable form. I work with startups and creative brands on physical and digital products, guided by one idea: less, but better.
                </p>
                <p className="max-w-[60ch] text-sm leading-relaxed text-neutral-500 md:text-base">
                  Available for freelance commissions, collaborations and studio partnerships.
                </p>
              </Reveal>
            </div>

            {/* Column 3: Architectural breathing room + Driven Result aligned to bottom */}
            <div className="col-span-2 flex flex-col justify-end border-t border-white/[0.08] px-4 py-8 md:col-span-1 md:border-t-0 md:px-7 md:py-20">
              <Reveal delay={160}>
                <p className="font-mono text-[11px] tracking-[0.16em] text-neutral-500 uppercase">Driven Result</p>
                <p className="mt-3 text-xl leading-snug font-medium tracking-tight md:text-2xl">
                  {NAME} — product designer, visualizer and creative director.
                </p>
              </Reveal>
            </div>

            {/* Column 4: Framed Portrait locked to Column 4 with + corner crosshairs */}
            <div className="col-span-2 flex flex-col justify-end border-t border-white/[0.08] p-4 md:col-span-1 md:border-t-0 md:p-5">
              <Reveal delay={200} className="relative border border-white/[0.18] bg-[#090909] p-2">
                <Crosshair className="top-0 left-0" />
                <Crosshair className="top-0 left-full" />
                <Crosshair className="top-full left-0" />
                <Crosshair className="top-full left-full" />
                <ClipImg src="/img/about.png" alt={NAME} className="aspect-[4/5] w-full object-cover object-top" />
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Stats Strip */}
      <div className="border-b border-white/[0.1] px-4 sm:px-6 md:px-10">
        <div className="relative mx-auto max-w-[1440px]">
          <GridRails />
          <Crosshair className="top-full left-0" />
          <Crosshair className="top-full left-full" />

          <div className="relative z-20 grid grid-cols-2 md:grid-cols-4">
            {stats.map(([n, s, l], i) => (
              <div
                key={l}
                className={`px-4 py-8 md:px-7 md:py-12 ${i < 2 ? 'border-b border-white/[0.08] md:border-b-0' : ''}`}
              >
                <div className="text-4xl font-medium tracking-tight md:text-6xl lg:text-7xl">
                  <Counter to={n} suffix={s} />
                </div>
                <div className="mt-2 font-mono text-[11px] tracking-[0.16em] text-neutral-500 uppercase">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Reel() {
  return (
    <section className="border-b border-white/[0.1] px-4 sm:px-6 md:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <GridRails />
        <Crosshair className="top-full left-0" />
        <Crosshair className="top-full left-full" />

        <div className="relative z-20 grid grid-cols-2 border-b border-white/[0.1] md:grid-cols-4">
          <div className="col-span-2 px-4 py-12 md:col-span-3 md:px-7 md:py-16">
            <Reveal>
              <Label>Showreel</Label>
              <h2 className="mt-6 text-6xl leading-[0.88] font-semibold tracking-tighter md:text-[7.5rem]">
                <Words text="Show" />
                <Words text="Case" className="text-neutral-600" />
              </h2>
            </Reveal>
          </div>
          <div className="col-span-2 flex items-end px-4 pb-8 md:col-span-1 md:justify-end md:px-7 md:pb-16">
            <span className="font-mono text-[11px] tracking-[0.16em] text-neutral-500 uppercase">
              Motion & 3D Visualization
            </span>
          </div>
        </div>

        <div className="relative z-20 p-4 md:p-6">
          <Reveal delay={100} className="relative border border-white/[0.15] bg-neutral-950">
            <Crosshair className="top-0 left-0" />
            <Crosshair className="top-0 left-full" />
            <Crosshair className="top-full left-0" />
            <Crosshair className="top-full left-full" />
            <div className="aspect-video overflow-hidden">
              <video src={VIDEO} autoPlay muted loop playsInline className="size-full object-cover" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Works({ onSelectWork }: { onSelectWork: (work: WorkItem) => void }) {
  const [hover, setHover] = useState<number | null>(null)
  const [filter, setFilter] = useState<WorkCategory>('All')
  const categories: WorkCategory[] = ['All', 'Product', 'Digital', 'Visual']
  const filtered = filter === 'All' ? works : works.filter((w) => w.category === filter)

  return (
    <section id="works" className="border-b border-white/[0.1] px-4 sm:px-6 md:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <GridRails />
        <Crosshair className="top-full left-0" />
        <Crosshair className="top-full left-full" />

        {/* Section Header locked to 4 columns */}
        <div className="relative z-20 grid grid-cols-2 border-b border-white/[0.1] md:grid-cols-4">
          <div className="col-span-2 px-4 py-12 md:px-7 md:py-16">
            <Reveal>
              <Label count={String(works.length).padStart(2, '0')}>Selected works</Label>
              <h2 className="mt-6 text-6xl leading-[0.88] font-semibold tracking-tighter md:text-[8.5rem]">
                <Words text="Show" />
                <Words text="case" className="text-neutral-600" />
              </h2>
            </Reveal>
          </div>
          <div className="col-span-2 flex flex-col justify-between gap-8 px-4 pb-10 md:px-7 md:py-16">
            <p className="max-w-md text-neutral-400 md:pt-8">
              My creative spirit comes alive in the digital realm, with nimble fingers flying across the device.
            </p>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by discipline">
              {categories.map((cat) => {
                const active = filter === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`border px-4 py-2 font-mono text-[11px] tracking-[0.16em] uppercase transition ${
                      active
                        ? 'border-white bg-white text-black'
                        : 'border-white/15 text-neutral-400 hover:border-white/50 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* 2-Card-per-Row Grid locked to 50% / 100% column lines */}
        <div className="relative z-20 grid grid-cols-2 md:grid-cols-4">
          {filtered.map((w, i) => {
            const globalIndex = works.findIndex((item) => item.title === w.title)
            return (
              <div
                key={w.title}
                className="relative col-span-2 border-b border-white/[0.1] p-4 md:p-6"
              >
                {i % 2 === 0 && <Crosshair className="top-full left-0 hidden md:block" />}
                {i % 2 === 1 && <Crosshair className="top-full left-full hidden md:block" />}

                <Reveal delay={(i % 2) * 80}>
                  <button
                    type="button"
                    onClick={() => onSelectWork(w)}
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                    className="group block w-full text-left"
                  >
                    <div
                      data-cursor="View"
                      className="relative aspect-[16/10] overflow-hidden border border-white/[0.12] bg-neutral-900"
                    >
                      <ClipImg
                        src={w.img}
                        alt={w.title}
                        className={`size-full transition-all duration-700 group-hover:scale-105 ${
                          w.title === 'Ghoomi' ? 'bg-black object-contain' : 'object-cover'
                        } ${hover !== null && hover !== i ? 'opacity-45' : ''}`}
                      />
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <div>
                        <span className="mr-3 font-mono text-xs text-neutral-500">
                          {String(globalIndex + 1).padStart(2, '0')}/
                        </span>
                        <h3 className="inline text-2xl font-medium tracking-tight md:text-3xl">{w.title}</h3>
                      </div>
                      <span className="font-mono text-[11px] tracking-[0.14em] text-neutral-500 uppercase">
                        {w.tags} · {w.year}
                      </span>
                    </div>
                  </button>
                </Reveal>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA Row aligned to 4 columns */}
        <div className="relative z-20 grid grid-cols-2 items-center md:grid-cols-4">
          <div className="col-span-2 px-4 py-10 md:col-span-3 md:px-7 md:py-14">
            <p className="max-w-xl text-xl leading-snug md:text-2xl">
              These selected projects reflect my approach to clarity, usability and design. Click any work above to inspect details or start a project brief.
            </p>
          </div>
          <div className="col-span-2 flex px-4 pb-10 md:col-span-1 md:justify-end md:px-7 md:py-14">
            <Button>Start a project</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectModal({
  work,
  onClose,
  onInquire,
}: {
  work: WorkItem | null
  onClose: () => void
  onInquire: (title: string) => void
}) {
  useEffect(() => {
    if (!work) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [work, onClose])

  if (!work) return null
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl border border-white/20 bg-[#0e0e0e] text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <Crosshair className="top-0 left-0" />
        <Crosshair className="top-0 left-full" />
        <Crosshair className="top-full left-0" />
        <Crosshair className="top-full left-full" />

        <div className="grid grid-cols-1 border-b border-white/[0.1] md:grid-cols-4">
          <div className="px-5 py-4 font-mono text-[11px] tracking-[0.16em] text-neutral-400 uppercase md:col-span-3 md:px-7">
            {work.tags} · {work.year}
          </div>
          <div className="flex items-center justify-end border-t border-white/[0.08] px-5 py-3 md:border-t-0 md:border-l md:border-white/[0.1] md:px-7">
            <button
              type="button"
              onClick={onClose}
              className="font-mono text-xs tracking-widest text-neutral-400 uppercase transition hover:text-white"
            >
              Close [Esc]
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="border-b border-white/[0.1] bg-neutral-950 p-4 md:border-r md:border-b-0 md:p-6">
            <img
              src={work.img}
              alt={work.title}
              className={`aspect-[16/10] w-full ${work.title === 'Ghoomi' ? 'bg-black object-contain' : 'object-cover'}`}
            />
          </div>
          <div className="flex flex-col justify-between gap-8 p-6 md:p-8">
            <div>
              <span className="font-mono text-[11px] tracking-[0.16em] text-neutral-500 uppercase">
                Discipline / {work.category}
              </span>
              <h3 id="project-modal-title" className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                {work.title}
              </h3>
              <p className="mt-5 text-base leading-relaxed text-neutral-300">{work.summary}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 border-t border-white/[0.1] pt-6">
              <button
                type="button"
                onClick={() => onInquire(work.title)}
                className="btn-fill inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-medium text-black"
              >
                Inquire about {work.title} <span>→</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="border border-white/20 px-5 py-3 font-mono text-xs tracking-widest text-neutral-300 uppercase transition hover:border-white hover:text-white"
              >
                Back to works
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Testimonials() {
  const [i, setI] = useState(0)
  const t = testimonials[i]
  const go = (d: number) => setI((i + d + testimonials.length) % testimonials.length)
  return (
    <section className="border-b border-white/[0.1] bg-[#111] px-4 sm:px-6 md:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <GridRails />
        <Crosshair className="top-full left-0" />
        <Crosshair className="top-full left-full" />

        <div className="relative z-20 grid grid-cols-2 md:grid-cols-4">
          <div className="col-span-2 flex flex-col justify-between gap-8 border-b border-white/[0.1] px-4 py-12 md:col-span-1 md:border-b-0 md:px-7 md:py-20">
            <div>
              <Label count={String(testimonials.length).padStart(2, '0')}>Testimonials</Label>
              <h2 className="mt-6 text-4xl leading-[0.95] font-semibold tracking-tighter md:text-5xl">
                <Words text={'Words That\nCarry Weight'} />
              </h2>
            </div>
            <div className="font-mono text-xs tracking-widest text-neutral-500">
              {String(i + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
            </div>
          </div>

          <div className="col-span-2 flex flex-col justify-between gap-12 px-4 py-12 md:col-span-3 md:px-7 md:py-20">
            <p key={i} className="reveal in min-h-[10rem] text-2xl leading-snug md:text-4xl">
              “{t.quote}”
            </p>
            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/[0.1] pt-8">
              <div className="flex items-center gap-4">
                <img src="/img/person.jpg" alt={t.name} loading="lazy" className="size-12 rounded-full object-cover md:size-14" />
                <div>
                  <div className="font-medium">{t.name}</div>
                  <div className="text-sm text-neutral-500">{t.role}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="border border-white/20 px-5 py-2.5 transition hover:border-white hover:bg-white hover:text-black"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="border border-white/20 px-5 py-2.5 transition hover:border-white hover:bg-white hover:text-black"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Clients() {
  return (
    <section className="border-b border-white/[0.1] px-4 sm:px-6 md:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <GridRails />
        <Crosshair className="top-full left-0" />
        <Crosshair className="top-full left-full" />

        <div className="relative z-20 grid grid-cols-2 border-b border-white/[0.1] md:grid-cols-4">
          <div className="col-span-2 px-4 py-12 md:px-7 md:py-16">
            <Label count={String(clients.length).padStart(2, '0')}>Clients</Label>
            <h2 className="mt-6 text-5xl leading-[0.94] font-semibold tracking-tighter md:text-7xl">
              <Words text={'Companies\nI’ve Worked With'} />
            </h2>
          </div>
          <div className="col-span-2 flex items-end px-4 pb-10 md:px-7 md:py-16">
            <p className="max-w-md text-neutral-400">
              I collaborate with companies who care about thoughtful design. Each project is shaped through understanding, refinement, and attention to detail. The goal is always the same: design that communicates clearly and leaves a lasting impression.
            </p>
          </div>
        </div>

        <ul className="relative z-20">
          {clients.map(([n, y], idx) => (
            <li
              key={n}
              className="group grid grid-cols-2 items-center border-b border-white/[0.1] transition-colors hover:bg-white/[0.02] md:grid-cols-4"
            >
              <span className="col-span-1 px-4 py-6 text-2xl font-medium tracking-tight text-neutral-300 transition-colors group-hover:text-white md:col-span-2 md:px-7 md:py-7 md:text-5xl">
                {n}
              </span>
              <span className="hidden px-7 py-7 font-mono text-xs tracking-widest text-neutral-600 uppercase md:block">
                {String(idx + 1).padStart(2, '0')}/
              </span>
              <span className="col-span-1 px-4 py-6 text-right font-mono text-sm text-neutral-500 md:px-7 md:py-7">
                {y}/
              </span>
            </li>
          ))}
        </ul>

        <div className="relative z-20 grid grid-cols-2 items-center md:grid-cols-4">
          <div className="col-span-1 px-4 py-8 md:col-span-2 md:px-7 md:py-10">
            <div className="text-lg font-medium md:text-xl">{NAME.toUpperCase()}</div>
            <div className="font-mono text-xs tracking-widest text-neutral-500 uppercase">Product Designer</div>
          </div>
          <div className="col-span-1 flex justify-end px-4 py-8 md:col-span-2 md:px-7 md:py-10">
            <Button>Book a call</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Approach() {
  return (
    <section className="border-b border-black/[0.12] bg-white px-4 text-black sm:px-6 md:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <GridRails light />
        <Crosshair light className="top-0 left-0" />
        <Crosshair light className="top-0 left-full" />
        <Crosshair light className="top-full left-0" />
        <Crosshair light className="top-full left-full" />

        <div className="relative z-20 grid grid-cols-2 border-b border-black/[0.12] md:grid-cols-4">
          <div className="col-span-2 px-4 py-12 md:px-7 md:py-16">
            <Label light count={String(steps.length).padStart(2, '0')}>
              Approach
            </Label>
            <h2 className="mt-6 text-5xl leading-[0.94] font-semibold tracking-tighter md:text-7xl">
              <Words text={'Creative\nApproach'} />
            </h2>
          </div>
          <div className="col-span-2 flex items-end px-4 pb-10 md:px-7 md:py-16">
            <p className="max-w-md text-neutral-600">
              Every project is different, but the path to great work stays the same: a balance of research, clarity, creativity, and refinement.
            </p>
          </div>
        </div>

        <div className="relative z-20 grid grid-cols-2 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <Reveal
              key={t}
              delay={i * 90}
              className={`flex flex-col justify-between px-4 py-10 md:px-7 md:py-14 ${
                i < 2 ? 'border-b border-black/[0.1] md:border-b-0' : ''
              }`}
            >
              <div className="font-mono text-sm text-neutral-400">0{i + 1}/</div>
              <div className="mt-12 md:mt-20">
                <h3 className="text-2xl font-medium tracking-tight">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600 md:text-base">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="border-b border-white/[0.1] px-4 sm:px-6 md:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <GridRails />
        <Crosshair className="top-full left-0" />
        <Crosshair className="top-full left-full" />

        <div className="relative z-20 grid grid-cols-2 md:grid-cols-4">
          <div className="col-span-2 flex flex-col justify-between border-b border-white/[0.1] md:border-b-0">
            <div className="px-4 py-12 md:px-7 md:py-16">
              <Reveal>
                <Label count={String(faqs.length).padStart(2, '0')}>FAQ</Label>
                <h2 className="mt-6 text-5xl leading-[0.94] font-semibold tracking-tighter md:text-7xl">
                  <Words text={'Frequently Asked\nQuestions'} />
                </h2>
              </Reveal>
            </div>

            <Reveal delay={100} className="relative border-t border-white/[0.1] bg-white/[0.02] px-4 py-8 md:px-7 md:py-10">
              <Crosshair className="top-0 left-0" />
              <Crosshair className="top-0 left-full hidden md:block" />
              <p className="text-2xl font-medium tracking-tight">Didn’t Find Your Answer?</p>
              <p className="mt-3 mb-6 max-w-md text-neutral-400">
                No worries — just reach out. I’m always happy to clarify or walk you through anything.
              </p>
              <Button>Send me a message</Button>
            </Reveal>
          </div>

          <ul className="col-span-2">
            {faqs.map((item, i) => (
              <li key={item.q} className="border-b border-white/[0.1] last:border-b-0">
                <button
                  type="button"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-6 px-4 py-6 text-left font-mono text-xs tracking-widest text-white uppercase transition-colors hover:text-neutral-300 md:px-7 md:py-7"
                >
                  <span>{item.q}</span>
                  <span className={`shrink-0 text-xl leading-none transition-transform duration-300 ${open === i ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    open === i ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]'
                  }`}
                >
                  <p className="overflow-hidden px-4 text-neutral-400 md:px-7">{item.a}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Contact({
  selectedProject,
  onClearProject,
}: {
  selectedProject: string | null
  onClearProject: () => void
}) {
  const [sent, setSent] = useState(false)
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (selectedProject) {
      setSent(false)
      setMessage((prev) =>
        prev.trim()
          ? prev
          : `Hi Shine, I'd like to discuss a project similar to "${selectedProject}".`,
      )
    }
  }, [selectedProject])

  const cellInput =
    'w-full bg-transparent px-4 py-5 text-base outline-none transition-colors placeholder:font-mono placeholder:text-xs placeholder:tracking-widest placeholder:text-neutral-600 placeholder:uppercase focus:bg-white/[0.02] md:px-7 md:py-6 md:text-lg'

  return (
    <section id="contact" className="border-b border-white/[0.1] px-4 sm:px-6 md:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <GridRails />
        <Crosshair className="top-full left-0" />
        <Crosshair className="top-full left-full" />

        <div className="relative z-20 grid grid-cols-2 md:grid-cols-4">
          <div className="col-span-2 flex flex-col justify-between gap-10 border-b border-white/[0.1] px-4 py-12 md:border-b-0 md:px-7 md:py-20">
            <div>
              <Label>Contact</Label>
              <h2 className="mt-6 text-6xl leading-[0.88] font-semibold tracking-tighter md:text-8xl">
                <Words text={'Let’s\nConnect'} />
              </h2>
              <p className="mt-8 max-w-sm text-neutral-400">
                Open to collaborations, freelance commissions and creative challenges.
              </p>
              {selectedProject && (
                <div className="mt-6 inline-flex items-center gap-3 border border-white/25 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] tracking-widest uppercase">
                  <span>Project: {selectedProject}</span>
                  <button
                    type="button"
                    aria-label="Clear selected project"
                    onClick={onClearProject}
                    className="text-neutral-400 hover:text-white"
                  >
                    ×
                  </button>
                </div>
              )}
            </div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-neutral-500 uppercase">
              I usually reply within 24 hours.
            </p>
          </div>

          <form
            className="col-span-2 flex flex-col justify-between"
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <input required name="name" aria-label="Name" className={`${cellInput} border-b border-white/[0.1]`} placeholder="Name *" />
              <input required name="email" aria-label="Email" type="email" className={`${cellInput} border-b border-white/[0.1]`} placeholder="Email *" />
              <input name="phone" aria-label="Phone" className={`${cellInput} border-b border-white/[0.1]`} placeholder="Phone" />
              <input name="budget" aria-label="Budget" className={`${cellInput} border-b border-white/[0.1]`} placeholder="Budget" />
              <textarea
                rows={4}
                name="message"
                aria-label="Project details or message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`${cellInput} resize-none border-b border-white/[0.1] md:col-span-2`}
                placeholder="Project Details / Message"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-8 md:px-7 md:py-10">
              <button
                type="submit"
                className="group btn-fill inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-medium text-black"
              >
                Send Request <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
              {sent ? (
                <span className="font-mono text-xs tracking-wide text-neutral-300">
                  Inquiry recorded locally in this preview (no email endpoint configured).
                </span>
              ) : (
                <span className="font-mono text-[11px] tracking-widest text-neutral-500 uppercase">
                  Static preview form
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="overflow-hidden px-4 sm:px-6 md:px-10">
      <div className="relative mx-auto max-w-[1440px]">
        <GridRails />

        <div className="relative z-20 grid grid-cols-2 border-b border-white/[0.1] md:grid-cols-4">
          <div className="col-span-2 border-b border-white/[0.1] px-4 py-10 md:border-b-0 md:px-7 md:py-14">
            <p className="max-w-sm text-neutral-400">
              Crafting thoughtful products built on clarity, purpose, and precision.
            </p>
          </div>
          <div className="flex flex-col gap-3 px-4 py-8 font-mono text-xs tracking-widest uppercase md:px-7 md:py-14">
            <span className="text-neutral-600">Index</span>
            {['Home', 'About', 'Works', 'Contact'].map((l) => (
              <a key={l} href={`#${l === 'Home' ? 'home' : l.toLowerCase()}`} className="text-neutral-400 transition-colors hover:text-white">
                {l}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-3 px-4 py-8 font-mono text-xs tracking-widest uppercase md:px-7 md:py-14">
            <span className="text-neutral-600">Follow on</span>
            {['LinkedIn', 'Instagram', 'Behance', 'X'].map((l) => (
              <a key={l} href="#contact" className="text-neutral-400 transition-colors hover:text-white">
                {l}
              </a>
            ))}
          </div>
        </div>

        <div className="relative z-20 grid grid-cols-2 border-b border-white/[0.1] font-mono text-xs text-neutral-500 md:grid-cols-4">
          <Crosshair className="top-full left-0" />
          <Crosshair className="top-full left-full" />
          <span className="col-span-1 px-4 py-5 md:col-span-2 md:px-7">© 2025 Shine Gamit. All rights reserved.</span>
          <span className="col-span-1 px-4 py-5 text-right md:col-span-2 md:px-7">Ahmedabad, Gujarat</span>
        </div>

        <div className="relative z-20 overflow-hidden px-4 pt-12 pb-6 md:px-7 md:pt-16 md:pb-8">
          <div className="text-[19vw] leading-[0.75] font-semibold tracking-tighter text-white/90 select-none md:text-[15.5vw]">
            Shine Gamit
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)
  const [activeWork, setActiveWork] = useState<WorkItem | null>(null)
  const [selectedProject, setSelectedProject] = useState<string | null>(null)
  const onDone = useCallback(() => setReady(true), [])

  const handleInquire = (title: string) => {
    setSelectedProject(title)
    setActiveWork(null)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#0e0e0e] font-sans text-white">
      <Preloader onDone={onDone} />
      <ScrollBar />
      <Cursor />
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <Tools />
        <About />
        <Reel />
        <Works onSelectWork={setActiveWork} />
        <Testimonials />
        <Clients />
        <Approach />
        <Faq />
        <Contact selectedProject={selectedProject} onClearProject={() => setSelectedProject(null)} />
      </main>
      <Footer />
      <ProjectModal work={activeWork} onClose={() => setActiveWork(null)} onInquire={handleInquire} />
    </div>
  )
}
