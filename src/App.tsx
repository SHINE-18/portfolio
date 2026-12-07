import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

const NAME = 'Shine Gamit'
const ROLE = 'Industrial Designer'

const works = [
  { title: 'Musync', tags: 'UI/UX · App Design', img: '/img/musync.png', year: '2025' },
  { title: 'Trace', tags: 'Product Design', img: '/img/trace.png', year: '2025' },
  { title: 'Ghoomi', tags: 'Lamp Design', img: '/img/ghoomi.png', year: '2024' },
  { title: 'Sprout', tags: 'Concept · Branding', img: '/img/sprout.jpg', year: '2024' },
  { title: 'Trophy Design', tags: 'Industrial Project', img: '/img/trophy.jpg', year: '2023' },
  { title: 'Teenage Engineering', tags: 'Visualization', img: '/img/te.jpg', year: '2023' },
]

const tools = ['ps', 'c4d', 'rhino', 'sw', 'pr', 'blender', 'framer', 'unreal', 'figma']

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

function Corners() {
  return (
    <>
      {['left-0 top-0', 'right-0 top-0', 'left-0 bottom-0', 'right-0 bottom-0'].map((p) => (
        <span
          key={p}
          aria-hidden="true"
          className={`pointer-events-none absolute z-20 size-2.5 border-white/60 ${p} ${
            p.includes('top') ? 'border-t' : 'border-b'
          } ${p.includes('left') ? 'border-l' : 'border-r'}`}
        />
      ))}
    </>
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
      { threshold: 0.15 },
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
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - t0) / 1600, 1)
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
    document.body.style.overflow = 'hidden'
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - t0) / 1800, 1)
      setN(Math.round((1 - Math.pow(1 - p, 2)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(() => {
        setOut(true)
        setTimeout(onDone, 500)
        setTimeout(() => {
          setGone(true)
          document.body.style.overflow = ''
        }, 1200)
      }, 250)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])
  if (gone) return null
  return (
    <div className={`preloader fixed inset-0 z-[100] flex items-center justify-center bg-white text-black ${out ? 'done' : ''}`}>
      <div className="go text-5xl font-semibold tracking-tighter md:text-8xl">
        {'Portfolio'.split('').map((c, i) => (
          <span key={i} className="mask">
            <span className="rise" style={{ transitionDelay: `${i * 60}ms` }}>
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
                <span className="rise" style={{ transitionDelay: `${(li * 3 + wi) * 80}ms` }}>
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
    if (!matchMedia('(hover: hover)').matches) return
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

function ClipImg({ src, alt, className }: { src: string; alt: string; className: string }) {
  const [ref, seen] = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={seen ? 'go size-full' : 'size-full'}>
      <div className="clip-img size-full">
        <img src={src} alt={alt} loading="lazy" className={className} />
      </div>
    </div>
  )
}

function Label({ children, count }: { children: ReactNode; count?: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-neutral-400 uppercase">
      <span className="h-px w-8 bg-neutral-600" />
      {children}
      {count && <span className="text-neutral-600">({count})</span>}
    </div>
  )
}

function Button({ children, href = '#contact', dark = false }: { children: ReactNode; href?: string; dark?: boolean }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ${
        dark ? 'bg-[#0e0e0e] text-white' : 'btn-fill bg-white text-black'
      }`}
    >
      {children}
      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
    </a>
  )
}

function Nav({ ready }: { ready: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    f()
    window.addEventListener('scroll', f)
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-[#0e0e0e]/80 backdrop-blur-md' : ''
      } ${ready ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'} duration-700`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-10">
        <a href="#home" className="text-lg leading-none font-semibold tracking-tight">
          Shine
          <br />
          Gamit
        </a>
        <nav className="hidden gap-10 font-mono text-xs tracking-widest uppercase md:flex">
          {['Home', 'About', 'Works', 'Contact'].map((l) => (
            <a key={l} href={`#${l === 'Home' ? 'home' : l.toLowerCase()}`} className="text-neutral-400 transition-colors hover:text-white">
              <span className="roll">
                <span>{l}</span>
                <span>{l}</span>
              </span>
            </a>
          ))}
        </nav>
        <Button>Book a Call</Button>
      </div>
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
    const f = () => {
      const y = Math.min(scrollY, innerHeight)
      if (imgRef.current) imgRef.current.style.transform = `translateY(${y * 0.12}px) scale(${1 + y * 0.0002})`
      if (lRef.current) lRef.current.style.transform = `translateX(${-y * 0.25}px)`
      if (rRef.current) rRef.current.style.transform = `translateX(${y * 0.25}px)`
    }
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  const letters = (w: string, off: number) =>
    w.split('').map((c, i) => (
      <span key={i} className="mask">
        <span className="rise" style={{ transitionDelay: `${off + i * 70}ms` }}>
          {c}
        </span>
      </span>
    ))
  return (
    <section id="home" className={`relative flex min-h-screen flex-col overflow-hidden px-6 pt-28 md:px-10 ${ready ? 'go' : ''}`}>
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 items-center justify-center">
        <h1 className="pointer-events-none absolute inset-x-0 top-1/2 z-0 flex -translate-y-1/2 flex-col items-center text-[26vw] leading-[0.78] font-semibold tracking-tighter text-white select-none md:flex-row md:justify-between md:text-[15vw]">
          <span ref={lRef}>{letters('SHINE', 300)}</span>
          <span ref={rRef}>{letters('GAMIT', 500)}</span>
        </h1>
        <div ref={imgRef} className="relative z-10 will-change-transform">
          <div className="clip-img" style={{ transitionDelay: '200ms' }}>
            <img
              src="/img/hero.jpg"
              alt="Shine Gamit portrait"
              className="h-[62vh] max-h-[640px] w-auto rounded-sm object-cover grayscale-[20%]"
            />
          </div>
        </div>
        <div className="fade-up absolute top-0 left-0 z-20 hidden font-mono text-xs tracking-widest uppercase md:block" style={{ animationDelay: '900ms' }}>
          Portfolio
          <div className="mt-2 text-neutral-500">© 2025</div>
        </div>
        <div className="fade-up absolute right-0 bottom-6 z-20 font-mono text-xs tracking-widest text-neutral-300 uppercase" style={{ animationDelay: '1000ms' }}>
          {ROLE}
        </div>
      </div>
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-2 gap-6 border-t border-neutral-800 py-6 md:grid-cols-4">
        {info.map(([k, v], i) => (
          <div key={k} className="fade-up" style={{ animationDelay: `${1000 + i * 120}ms` }}>
            <div className="font-mono text-[11px] tracking-widest text-neutral-500 uppercase">{k}</div>
            <div className="mt-1 text-sm md:text-base">{v}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Tools() {
  const row = [...tools, ...tools]
  return (
    <div className="overflow-hidden border-y border-neutral-800 py-8">
      <div className="marquee flex w-max gap-16 pr-16">
        {row.map((t, i) => (
          <img key={i} src={`/img/tool-${t}.png`} alt="" className="size-14 rounded-xl object-cover opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-[1440px] px-6 py-28 md:px-10 md:py-40">
      <Reveal>
        <Label>About</Label>
      </Reveal>
      <div className="mt-12 grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <ClipImg src="/img/about.png" alt={NAME} className="aspect-[4/5] w-full rounded-sm object-cover object-top" />
        </Reveal>
        <div className="flex flex-col justify-between gap-12 md:col-span-7 md:pl-10">
          <Reveal delay={100}>
            <h2 className="text-4xl leading-[1.05] font-medium tracking-tight md:text-6xl">
              <Words text={NAME} />
            </h2>
            <p className="mt-3 text-neutral-400">Freelance creative professional based in Ahmedabad, Gujarat.</p>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-300">
              Industrial designer in Ahmedabad, designing products from sketch to manufacturable form. I work with startups and creative brands on physical and digital products, guided by one idea: less, but better.
            </p>
            <p className="mt-4 max-w-xl text-neutral-500">Available for freelance commissions, collaborations and studio partnerships.</p>
          </Reveal>
          <Reveal delay={200}>
            <p className="font-mono text-xs tracking-widest text-neutral-500 uppercase">Driven Result</p>
            <p className="mt-3 max-w-xl text-2xl leading-snug md:text-3xl">{NAME} — product designer, visualizer and creative director.</p>
          </Reveal>
        </div>
      </div>
      <div className="mt-24 grid grid-cols-2 gap-y-12 border-t border-neutral-800 pt-12 md:grid-cols-4">
        {stats.map(([n, s, l]) => (
          <div key={l}>
            <div className="text-5xl font-medium tracking-tight md:text-7xl">
              <Counter to={n} suffix={s} />
            </div>
            <div className="mt-2 font-mono text-xs tracking-widest text-neutral-500 uppercase">{l}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Reel() {
  return (
    <section className="border-t border-neutral-800 px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <Label>Showreel</Label>
          <h2 className="mt-8 text-6xl leading-[0.9] font-semibold tracking-tighter md:text-[8rem]">
            <Words text="Show" />
            <Words text="Case" className="text-neutral-600" />
          </h2>
        </Reveal>
        <Reveal delay={120} className="mt-12">
          <div className="relative aspect-video overflow-hidden rounded-sm bg-neutral-900">
            <video src={VIDEO} autoPlay muted loop playsInline className="size-full object-cover" />
            <Corners />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Works() {
  const [hover, setHover] = useState<number | null>(null)
  return (
    <section id="works" className="mx-auto max-w-[1440px] px-6 pb-28 md:px-10 md:pb-40">
      <Reveal>
        <Label count="06">Selected works</Label>
        <h2 className="mt-8 text-6xl leading-[0.9] font-semibold tracking-tighter md:text-[9rem]">
          <Words text="Show" />
          <Words text="case" className="text-neutral-600" />
        </h2>
        <p className="mt-6 max-w-md text-neutral-400">My creative spirit comes alive in the digital realm, with nimble fingers flying across the device.</p>
      </Reveal>
      <div className="mt-16 grid gap-x-6 gap-y-14 md:grid-cols-2">
        {works.map((w, i) => (
          <Reveal key={w.title} delay={(i % 2) * 120} className={i % 2 ? 'md:mt-24' : ''}>
            <a
              href="#contact"
              className="group block"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <div data-cursor="View" className="aspect-[4/3] overflow-hidden rounded-sm bg-neutral-900">
                <ClipImg
                  src={w.img}
                  alt={w.title}
                  className={`size-full object-cover transition-all duration-700 group-hover:scale-105 ${hover !== null && hover !== i ? 'opacity-40' : ''}`}
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between border-b border-neutral-800 pb-4">
                <h3 className="text-2xl font-medium tracking-tight md:text-3xl">{w.title}</h3>
                <span className="font-mono text-xs tracking-widest text-neutral-500 uppercase">{w.tags}</span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-24 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <p className="max-w-lg text-2xl leading-snug md:text-3xl">
          These selected projects reflect my approach to clarity, usability and design. Explore additional case studies and work examples.
        </p>
        <Button>Explore all works</Button>
      </Reveal>
    </section>
  )
}

function Testimonials() {
  const [i, setI] = useState(0)
  const t = testimonials[i]
  const go = (d: number) => setI((i + d + testimonials.length) % testimonials.length)
  return (
    <section className="border-y border-neutral-800 bg-[#111] px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1440px]">
        <Label count="04">Testimonials</Label>
        <div className="mt-12 grid gap-12 md:grid-cols-12">
          <h2 className="text-5xl leading-[0.95] font-semibold tracking-tighter md:col-span-4 md:text-7xl">
            <Words text={'Words That\nCarry Weight'} />
          </h2>
          <div className="md:col-span-8">
            <p key={i} className="reveal in min-h-[12rem] text-2xl leading-snug md:text-4xl">
              “{t.quote}”
            </p>
            <div className="mt-10 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img src="/img/person.jpg" alt="" className="size-14 rounded-full object-cover" />
                <div>
                  <div className="font-medium">{t.name}</div>
                  <div className="text-sm text-neutral-500">{t.role}</div>
                </div>
              </div>
              <div className="flex gap-3 font-mono text-xs tracking-widest uppercase">
                <button onClick={() => go(-1)} className="rounded-full border border-neutral-700 px-5 py-2 transition hover:bg-white hover:text-black">Prev</button>
                <button onClick={() => go(1)} className="rounded-full border border-neutral-700 px-5 py-2 transition hover:bg-white hover:text-black">Next</button>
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
    <section className="mx-auto max-w-[1440px] px-6 py-28 md:px-10 md:py-40">
      <Label count="08">Clients</Label>
      <div className="mt-12 grid gap-10 md:grid-cols-12">
        <h2 className="text-5xl leading-[0.95] font-semibold tracking-tighter md:col-span-6 md:text-7xl">
          <Words text={'Companies\nI’ve Worked With'} />
        </h2>
        <p className="text-neutral-400 md:col-span-5 md:col-start-8">
          I collaborate with companies who care about thoughtful design. Each project is shaped through understanding, refinement, and attention to detail. The goal is always the same: design that communicates clearly and leaves a lasting impression.
        </p>
      </div>
      <ul className="mt-16 border-t border-neutral-800">
        {clients.map(([n, y]) => (
          <li key={n} className="group flex items-center justify-between border-b border-neutral-800 py-6 transition-all hover:pl-4">
            <span className="text-3xl font-medium tracking-tight transition-colors group-hover:text-white md:text-6xl text-neutral-300">{n}</span>
            <span className="font-mono text-sm text-neutral-500">{y}/</span>
          </li>
        ))}
      </ul>
      <div className="mt-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <div className="text-xl font-medium">{NAME.toUpperCase()}</div>
          <div className="font-mono text-xs tracking-widest text-neutral-500 uppercase">Product Designer</div>
        </div>
        <Button>Book a call</Button>
      </div>
    </section>
  )
}

function Approach() {
  return (
    <section className="bg-white px-6 py-28 text-black md:px-10 md:py-40">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-neutral-500 uppercase">
          <span className="h-px w-8 bg-neutral-400" />
          Approach <span className="text-neutral-400">(04)</span>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <h2 className="text-5xl leading-[0.95] font-semibold tracking-tighter md:col-span-6 md:text-7xl">
            <Words text={'Creative\nApproach'} />
          </h2>
          <p className="text-neutral-600 md:col-span-5 md:col-start-8">
            Every project is different, but the path to great work stays the same: a balance of research, clarity, creativity, and refinement.
          </p>
        </div>
        <div className="mt-16 grid gap-px bg-neutral-200 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 100} className="bg-white py-8 md:px-6 md:first:pl-0">
              <div className="font-mono text-sm text-neutral-400">0{i + 1}/</div>
              <h3 className="mt-16 text-2xl font-medium tracking-tight">{t}</h3>
              <p className="mt-3 text-neutral-600">{d}</p>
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
    <section className="border-t border-neutral-800 px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1440px] gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <Label count="06">FAQ</Label>
            <h2 className="mt-8 text-5xl leading-[0.95] font-semibold tracking-tighter md:text-7xl">
              <Words text={'Frequently Asked\nQuestions'} />
            </h2>
          </Reveal>
          <Reveal delay={120} className="mt-12 border border-neutral-800 p-6 md:p-8">
            <p className="text-2xl font-medium tracking-tight">Didn’t Find Your Answer?</p>
            <p className="mt-3 mb-6 text-neutral-400">
              No worries — just reach out. I’m always happy to clarify or walk you through anything.
            </p>
            <Button>Send me a message</Button>
          </Reveal>
        </div>
        <ul className="border-t border-neutral-800 md:col-span-7">
          {faqs.map((item, i) => (
            <li key={item.q} className="border-b border-neutral-800">
              <button
                type="button"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left font-mono text-xs tracking-widest text-white uppercase transition-colors hover:text-neutral-300"
              >
                <span>{item.q}</span>
                <span className={`text-xl leading-none transition-transform duration-300 ${open === i ? 'rotate-45' : ''}`}>
                  +
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  open === i ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]'
                }`}
              >
                <p className="overflow-hidden text-neutral-400">{item.a}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const field = 'w-full border-b border-neutral-700 bg-transparent py-4 text-lg outline-none transition-colors placeholder:text-neutral-600 focus:border-white'
  return (
    <section id="contact" className="mx-auto max-w-[1440px] px-6 py-28 md:px-10 md:py-40">
      <Label>Contact</Label>
      <div className="mt-12 grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 className="text-6xl leading-[0.9] font-semibold tracking-tighter md:text-8xl">
            <Words text={'Let’s\nConnect'} />
          </h2>
          <p className="mt-8 max-w-sm text-neutral-400">Open to collaborations, freelance commissions and creative challenges.</p>
          <p className="mt-10 font-mono text-xs tracking-widest text-neutral-500 uppercase">I usually reply within 24 hours.</p>
        </div>
        <form
          className="md:col-span-7"
          onSubmit={(e) => {
            e.preventDefault()
            setSent(true)
          }}
        >
          <div className="grid gap-x-8 md:grid-cols-2">
            <input required className={field} placeholder="Name" />
            <input required type="email" className={field} placeholder="Email" />
            <input className={field} placeholder="Phone" />
            <input className={field} placeholder="Budget" />
          </div>
          <textarea rows={4} className={`${field} mt-0 resize-none`} placeholder="Message" />
          <div className="mt-10 flex items-center gap-6">
            <button type="submit" className="group inline-flex items-center gap-3 btn-fill rounded-full bg-white px-8 py-4 text-sm font-medium text-black">
              Send Request <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
            {sent && <span className="text-sm text-neutral-400">Thanks, your request has been noted.</span>}
          </div>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="overflow-hidden border-t border-neutral-800 px-6 pt-16 md:px-10">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-10 md:flex-row">
        <p className="max-w-sm text-neutral-400">Crafting thoughtful products built on clarity, purpose, and precision.</p>
        <div className="flex gap-16 font-mono text-xs tracking-widest uppercase">
          <div className="flex flex-col gap-3">
            {['Home', 'About', 'Works', 'Contact'].map((l) => (
              <a key={l} href={`#${l === 'Home' ? 'home' : l.toLowerCase()}`} className="text-neutral-400 hover:text-white">
                {l}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-neutral-600">Follow on</span>
            {['LinkedIn', 'Instagram', 'Behance', 'X'].map((l) => (
              <a key={l} href="#" className="text-neutral-400 hover:text-white">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-[1440px] items-center justify-between border-t border-neutral-900 pt-6 font-mono text-xs text-neutral-600">
        <span>© 2025 Shine Gamit. All rights reserved.</span>
        <span>Ahmedabad, Gujarat</span>
      </div>
      <div className="mx-auto mt-16 max-w-[1440px] text-[21vw] leading-[0.75] font-semibold tracking-tighter text-white/90 select-none md:text-[17vw]">
        Shine Gamit
      </div>
    </footer>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)
  const onDone = useCallback(() => setReady(true), [])
  return (
    <div className="min-h-screen bg-[#0e0e0e] font-sans text-white">
      <Preloader onDone={onDone} />
      <ScrollBar />
      <Cursor />
      <Nav ready={ready} />
      <Hero ready={ready} />
      <Tools />
      <About />
      <Reel />
      <Works />
      <Testimonials />
      <Clients />
      <Approach />
      <Faq />
      <Contact />
      <Footer />
    </div>
  )
}
