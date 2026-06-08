import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import {
  Apple,
  ArrowRight,
  BookOpenCheck,
  Building2,
  CheckCircle2,
  Code2,
  Download,
  FlaskConical,
  Laptop,
  LockKeyhole,
  Mail,
  Menu,
  MonitorCheck,
  Phone,
  Presentation,
  ShieldCheck,
  TerminalSquare,
  TimerReset,
  Users,
  X,
} from 'lucide-react'

const appLogo = '/assets/AppLogo.ico'

const navItems = [
  { label: 'Downloads', href: '#downloads' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Features', href: '#features' },
  { label: 'Security', href: '#security' },
]

const useCases = [
  { label: 'Online college exams', icon: BookOpenCheck },
  { label: 'Coding contests', icon: Code2 },
  { label: 'Remote interviews', icon: Users },
  { label: 'Company assessments', icon: Building2 },
  { label: 'Lab tests', icon: FlaskConical },
]

const downloads = [
  {
    os: 'Windows',
    title: 'Skyra for Windows',
    copy: 'Installer for Windows desktops and labs.',
    href: 'https://github.com/MrCoyote2075/Skyra/releases/download/V4.2/Skyra.Exam.Launcher.Setup.4.2.0.exe',
    icon: Laptop,
  },
  {
    os: 'macOS',
    title: 'Skyra for macOS',
    copy: 'DMG package for Apple Silicon and Intel.',
    href: 'https://github.com/MrCoyote2075/Skyra/releases/download/V4.1-mac/Skyra.Exam.Launcher-4.1.0-arm64.dmg',
    icon: Apple,
  },
  {
    os: 'Linux',
    title: 'Skyra for Linux',
    copy: 'AppImage for Linux assessment environments.',
    href: 'https://github.com/MrCoyote2075/Skyra/releases/download/V4.2-linux/Skyra.Exam.Launcher-4.2.0.AppImage',
    icon: TerminalSquare,
  },
]

const guides = [
  {
    title: 'Download app PPT',
    copy: 'Installation steps and system preparation guide.',
    href: '/presentations/Skyra-App-Download-Guide.pptx',
  },
  {
    title: 'Accessing guide PPT',
    copy: 'Candidate login, access code, and exam launch guide.',
    href: '/presentations/Skyra-Accessing-Guide.pptx',
  },
]

const workflow = [
  {
    title: 'Launch Skyra',
    copy: 'Opens fullscreen kiosk mode with session checks.',
  },
  {
    title: 'Sign in',
    copy: 'Google login inside a controlled, restricted view.',
  },
  {
    title: 'Enter access code',
    copy: 'DP- codes validate and reconstruct the exam link.',
  },
  {
    title: 'Take the exam',
    copy: 'Exam runs in a restricted BrowserView with monitoring.',
  },
]

const features = [
  {
    title: 'Kiosk shell',
    copy: 'Always-on-top fullscreen window locks the assessment environment.',
    icon: MonitorCheck,
  },
  {
    title: 'Restricted BrowserView',
    copy: 'Exams load in an Electron BrowserView with safer runtime boundaries.',
    icon: LockKeyhole,
  },
  {
    title: 'Access codes',
    copy: 'DP- codes hide raw exam links from candidates.',
    icon: ShieldCheck,
  },
  {
    title: 'Session cleanup',
    copy: 'Browser storage is wiped at startup and exit.',
    icon: TimerReset,
  },
]

const securityItems = [
  'DevTools & right-click blocked',
  'F12, F11, Ctrl+W, Ctrl+T, Alt+F4 blocked',
  'Multi-monitor detection',
  'Focus-loss warnings & grace period',
  'Termination overlay on violations',
  'Session traces wiped on exit',
]

const heroMetrics = [
  ['3-strike', 'focus policy'],
  ['Live', 'display checks'],
  ['Clean', 'session reset'],
]

function Reveal({ children, className = '', delay = 0 }) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
      viewport={{ once: true, amount: 0.2 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  )
}

/* Animated word-by-word heading reveal */
function AnimatedHeading({ text, className = '', delay = 0 }) {
  const shouldReduceMotion = useReducedMotion()
  const words = text.split(' ')

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.25em]"
          initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: delay + i * 0.07 }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}

/* 3D Tilt card wrapper */
function TiltCard({ children, className = '' }) {
  const ref = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const shouldReduceMotion = useReducedMotion()

  const handleMove = (e) => {
    if (shouldReduceMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    setTilt({
      x: ((e.clientY - cy) / rect.height) * -8,
      y: ((e.clientX - cx) / rect.width) * 8,
    })
  }

  const handleLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      style={{ transformStyle: 'preserve-3d', perspective: 800 }}
    >
      {children}
    </motion.div>
  )
}

/* Scroll progress bar */
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  return (
    <motion.div
      className="fixed left-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-skyra-teal via-[#5ce6d6] to-skyra-teal"
      style={{ scaleX }}
    />
  )
}

function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState('')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const updatePageState = () => {
      setIsScrolled(window.scrollY > 24)

      const activationLine = window.innerHeight * 0.35
      const activeItem = navItems.reduce((current, item) => {
        const section = document.querySelector(item.href)

        if (!section) {
          return current
        }

        return section.getBoundingClientRect().top <= activationLine ? item.href : current
      }, '')

      setActiveHref(activeItem)
    }

    updatePageState()
    window.addEventListener('scroll', updatePageState, { passive: true })
    window.addEventListener('resize', updatePageState)

    return () => {
      window.removeEventListener('scroll', updatePageState)
      window.removeEventListener('resize', updatePageState)
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b px-5 transition-all duration-300 md:px-10 xl:px-16 ${isScrolled || isMenuOpen
          ? 'border-white/10 bg-skyra-charcoal/95 py-3 shadow-2xl shadow-black/30 backdrop-blur-2xl'
          : 'border-white/10 bg-skyra-charcoal/70 py-4 backdrop-blur-xl shadow-lg shadow-black/20'
        }`}
    >
      <div className="mx-auto flex max-w-7xl xl:max-w-[1360px] items-center justify-between gap-5">
        <a
          className="inline-flex items-center gap-3 text-lg font-black text-white"
          href="#top"
          aria-label="Skyra home"
          onClick={() => setIsMenuOpen(false)}
        >
          <img className="h-9 w-9 rounded-lg" src={appLogo} alt="" />
          <span className="tracking-tight">Skyra</span>
        </a>

        <nav className="hidden items-center gap-6 text-xs font-bold uppercase tracking-wider lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              className={`py-1.5 transition border-b-2 ${activeHref === item.href
                  ? 'border-skyra-teal text-white'
                  : 'border-transparent text-white/70 hover:border-white/30 hover:text-white'
                }`}
              href={item.href}
              aria-current={activeHref === item.href ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a className="secondary-action min-h-10 px-5 text-sm font-bold uppercase tracking-widest text-white" href="#support">
            Support
          </a>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white lg:hidden"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {isMenuOpen && (
        <nav className="mx-auto mt-4 grid max-w-7xl gap-2 rounded-lg border border-white/10 bg-skyra-charcoal/95 p-3 text-sm font-bold text-white shadow-lift lg:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              className={`rounded-md px-3 py-3 transition hover:bg-white/10 ${activeHref === item.href ? 'bg-white/15 text-white' : 'text-white/75'
                }`}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a className="primary-action mt-1" href="#support" onClick={() => setIsMenuOpen(false)}>
            Support
          </a>
        </nav>
      )}
    </header>
  )
}

function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-skyra-charcoal" />
      <div className="hero-grid absolute inset-0 opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(31,182,166,0.15),transparent_40%),linear-gradient(90deg,rgba(8,20,27,1)_0%,rgba(8,20,27,0.9)_30%,rgba(8,20,27,0.4)_100%)]" />
    </div>
  )
}

function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const floatAnimation = shouldReduceMotion ? {} : { y: [0, -14, 0] }
  const floatTransition = shouldReduceMotion
    ? {}
    : { duration: 7, repeat: Infinity, ease: 'easeInOut' }

  return (
    <section id="top" className="relative isolate min-h-[96vh] flex items-center text-white overflow-hidden">
      <HeroScene />

      <div className="relative z-10 w-full px-5 md:px-10 xl:px-16 pt-24 pb-16">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & Metrics */}
          <div className="flex flex-col justify-center">
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 mb-6 rounded-full border border-skyra-gold/30 bg-skyra-gold/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-skyra-gold backdrop-blur-md w-fit"
              initial={{ opacity: 0, y: -16, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-skyra-gold opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-skyra-gold" />
              </span>
              Official Skyra application page
            </motion.div>

            {/* H1 word-by-word */}
            <h1 className="mb-6 text-6xl font-black leading-[0.95] tracking-tighter text-white sm:text-7xl lg:text-8xl xl:text-9xl">
              <AnimatedHeading text="Skyra" delay={0.1} />
            </h1>

            {/* Typewriter subtitle */}
            <motion.p
              className="max-w-xl text-lg leading-relaxed text-white/70 md:text-xl xl:text-2xl xl:leading-relaxed min-h-[4rem]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <TypeAnimation
                sequence={[
                  'A professional secure exam launcher.',
                  1200,
                  'Keeps candidates in a controlled desktop environment.',
                  1200,
                  'Built for online assessments and coding contests.',
                  1200,
                ]}
                wrapper="span"
                speed={55}
                repeat={Infinity}
              />
            </motion.p>

            {/* Buttons */}
            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <a className="primary-action w-full sm:w-auto px-8 py-4 text-sm uppercase tracking-widest" href="#downloads">
                <Download size={18} aria-hidden="true" />
                Download Skyra
              </a>
              <a className="secondary-action w-full sm:w-auto px-8 py-4 text-sm uppercase tracking-widest" href="#workflow">
                View workflow
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </motion.div>

            {/* Metric Cards with CountUp */}
            <div className="mt-12 grid max-w-xl gap-4 grid-cols-3">
              {heroMetrics.map(([value, label], i) => (
                <motion.div
                  key={label}
                  className="group relative overflow-hidden rounded-xl border border-white/5 bg-white/5 p-4 backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-white/10 shadow-2xl"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65 + i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.04 }}
                >
                  <div className="absolute -right-4 -top-4 h-16 w-16 bg-skyra-teal/10 blur-2xl group-hover:bg-skyra-teal/20 transition-colors" />
                  <strong className="relative block text-2xl font-black text-white mb-1">{value}</strong>
                  <span className="relative text-[10px] font-black uppercase tracking-wider text-white/50 group-hover:text-white/80 transition-colors">{label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Mockup with entrance animation */}
          <div className="hidden lg:flex flex-col items-center xl:items-end justify-center w-full relative pt-16">
            <motion.div
              initial={{ opacity: 0, x: 60, rotate: 0 }}
              animate={{ opacity: 1, x: 0, rotate: 3 }}
              transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                animate={floatAnimation}
                transition={floatTransition}
                style={{ rotate: 3 }}
                className="w-full max-w-[540px] xl:max-w-[600px] rounded-xl border border-white/10 bg-slate-50 shadow-mockup"
              >
              <div className="flex items-center gap-2 rounded-t-xl bg-skyra-ink px-6 py-4">
                <span className="h-3 w-3 rounded-full bg-skyra-coral shadow-[0_0_10px_rgba(240,108,84,0.4)]" />
                <span className="h-3 w-3 rounded-full bg-skyra-gold shadow-[0_0_10px_rgba(229,168,58,0.4)]" />
                <span className="h-3 w-3 rounded-full bg-skyra-teal shadow-[0_0_10px_rgba(31,182,166,0.4)]" />
                <div className="ml-6 h-3.5 w-60 rounded-full bg-white/10" />
              </div>

              <div className="grid min-h-[440px] grid-cols-[100px_1fr]">
                <div className="border-r border-slate-200 bg-slate-50/50 px-4 py-8 flex flex-col items-center rounded-bl-xl">
                  <div className="mb-10 grid h-12 w-12 place-items-center rounded-xl bg-white shadow-soft ring-1 ring-slate-200/50">
                    <img className="h-8 w-8" src={appLogo} alt="" />
                  </div>
                  <div className="grid gap-5 w-full px-2">
                    <span className="h-2 rounded-full bg-slate-200" />
                    <span className="h-2 w-10 rounded-full bg-slate-200" />
                    <span className="h-2 w-14 rounded-full bg-slate-200" />
                  </div>
                </div>

                <div className="grid gap-6 p-6 text-skyra-ink">
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2 rounded-lg bg-skyra-mint/60 px-4 py-2 text-[11px] font-black text-skyra-teal ring-1 ring-skyra-teal/20 backdrop-blur-sm">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-skyra-teal opacity-75"></span>
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-skyra-teal"></span>
                      </span>
                      Exam session locked
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-white/80 px-4 py-2 text-right shadow-soft ring-1 ring-slate-100">
                      <p className="mb-0.5 text-[8px] font-black uppercase tracking-widest text-slate-400">Timer</p>
                      <strong className="font-mono text-base tabular-nums">01:42:18</strong>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
                      <p className="mb-1 text-[8px] font-black uppercase tracking-widest text-slate-400">Access code</p>
                      <strong className="text-xs tracking-tight text-slate-800">DP-4827-19QX</strong>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
                      <p className="mb-1 text-[8px] font-black uppercase tracking-widest text-slate-400">Environment</p>
                      <strong className="text-xs text-slate-800">Secure BrowserView</strong>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
                    <div className="scan-line absolute inset-x-0 top-0 h-16" />
                    <div className="mb-4 h-3 w-3/4 rounded-full bg-slate-100" />
                    <div className="mb-4 h-24 rounded-xl bg-slate-50/80 ring-1 ring-slate-100" />
                    <div className="grid gap-3">
                      <span className="h-2.5 rounded-full bg-slate-100" />
                      <span className="h-2.5 w-11/12 rounded-full bg-slate-100" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

            {/* Floating Details Strip */}
            <div className="mt-8 flex gap-3 justify-center xl:justify-end w-full max-w-[540px] xl:max-w-[600px] px-2">
              {[
                ['Focus', 'Protected'],
                ['Displays', '1 active'],
                ['Shortcuts', 'Blocked'],
              ].map(([label, value]) => (
                <motion.div
                  key={label}
                  className="group flex flex-col justify-center flex-1 min-w-28 rounded-xl border border-white/10 bg-white/5 p-4 text-white shadow-2xl backdrop-blur-2xl transition duration-300 hover:bg-white/10"
                  whileHover={{ y: -3, borderColor: 'rgba(31,182,166,0.4)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <span className="mb-0.5 block text-[9px] font-black uppercase tracking-widest text-white/50 group-hover:text-skyra-teal transition-colors">
                    {label}
                  </span>
                  <strong className="text-xs font-bold tracking-wide">{value}</strong>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProofStrip() {
  return (
    <section className="relative z-20 lg:-mt-8 -mt-0 border-y border-slate-200 bg-white/80 backdrop-blur-md px-5 py-6 md:px-10 xl:px-16" aria-label="Skyra use cases">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-4">
        <span className="w-full text-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Trusted for variety of assessments</span>
        {useCases.map(({ label, icon: Icon }) => (
          <span
            key={label}
            className="inline-flex items-center gap-3 rounded-xl border border-slate-200/60 bg-slate-50/50 px-5 py-3 text-[11px] font-black uppercase tracking-wider text-slate-600 shadow-sm transition-all hover:border-skyra-teal/30 hover:bg-white hover:text-skyra-teal"
          >
            <Icon size={16} className="text-skyra-teal" aria-hidden="true" />
            {label}
          </span>
        ))}
      </div>
    </section>
  )
}

function SectionHeading({ kicker, title, copy, dark = false }) {
  return (
    <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-4xl">
        <p className={`section-kicker ${dark ? 'text-skyra-gold' : 'text-skyra-teal'}`}>{kicker}</p>
        <h2 className={`text-4xl font-black leading-[1.05] md:text-6xl ${dark ? 'text-white' : 'text-skyra-ink'}`}>
          <AnimatedHeading text={title} />
        </h2>
      </div>
      {copy && (
        <p className={`max-w-md text-base leading-7 md:text-lg ${dark ? 'text-white/70' : 'text-slate-600'}`}>
          {copy}
        </p>
      )}
    </div>
  )
}

function Downloads() {
  return (
    <section id="downloads" className="px-5 pt-12 pb-20 md:px-10 md:pt-16 md:pb-24 xl:px-16 bg-white">
      <Reveal className="mx-auto max-w-7xl">
        <SectionHeading
          kicker="Downloads"
          title="Get Skyra for your platform."
        />
      </Reveal>

      <div className="mx-auto max-w-7xl grid gap-6 lg:grid-cols-3">
        {downloads.map(({ os, title, copy, href, icon: Icon, featured }, index) => (
          <Reveal key={os} delay={index * 0.06}>
            <article
              className={`group flex min-h-[360px] w-full max-w-md mx-auto lg:max-w-none flex-col rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-2 ${featured
                  ? 'border-skyra-teal/40 bg-gradient-to-b from-white to-skyra-mint/20 shadow-glow'
                  : 'border-slate-200 shadow-soft hover:border-skyra-teal/30 hover:shadow-glow'
                }`}
            >
              <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-colors ${featured ? 'bg-skyra-teal text-white' : 'bg-skyra-mint text-skyra-teal group-hover:bg-skyra-teal group-hover:text-white'
                }`}>
                <Icon size={28} aria-hidden="true" />
              </div>
              <span className="mb-2 text-xs font-black uppercase tracking-widest text-skyra-teal">{os}</span>
              <h3 className="mb-2 text-3xl font-black tracking-tight text-skyra-ink">{title}</h3>
              <p className="mb-5 text-base leading-relaxed text-slate-600">{copy}</p>
              <a className={`mt-auto w-full primary-action px-6 py-4 uppercase tracking-[0.15em] text-xs font-bold ${featured ? '' : 'bg-slate-100 text-slate-600 hover:bg-skyra-teal hover:text-white'
                }`} href={href} download>
                <Download size={16} aria-hidden="true" />
                Get for {os}
              </a>
            </article>
          </Reveal>
        ))}
      </div>

    </section>
  )
}

function Guides() {
  return (
    <section id="guides" className="px-5 pb-20 md:px-10 md:pb-24 xl:px-16 bg-white">
      <Reveal className="mx-auto max-w-7xl mb-10">
        <SectionHeading
          kicker="Resources"
          title="Guides & presentations."
        />
      </Reveal>

      <div className="mx-auto max-w-7xl grid gap-5 md:grid-cols-2">
        {guides.map((guide, index) => (
          <Reveal key={guide.title} delay={index * 0.08}>
            <TiltCard>
              <a
                className="group flex h-full flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-skyra-teal/40 hover:shadow-glow"
                href={guide.href}
                download
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-skyra-mint text-skyra-teal transition-colors group-hover:bg-skyra-teal group-hover:text-white">
                  <Presentation size={28} aria-hidden="true" />
                </span>
                <span className="flex-1">
                  <strong className="mb-2 block text-2xl font-black tracking-tight text-skyra-ink">{guide.title}</strong>
                  <span className="text-base leading-relaxed text-slate-600">{guide.copy}</span>
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-skyra-teal transition group-hover:gap-3">
                  Download PPT
                  <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}


function Workflow() {
  return (
    <section id="workflow" className="section-shell bg-[#edfaf8]">
      <Reveal>
        <SectionHeading
          kicker="How it works"
          title="Four steps to a secure exam."
        />
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {workflow.map((step, index) => (
          <Reveal key={step.title} delay={index * 0.08}>
            <TiltCard>
              <article className="card-base min-h-64 p-6">
                <motion.span
                  className="mb-8 inline-flex h-12 min-w-12 items-center justify-center rounded-lg bg-skyra-mint px-3 font-black text-skyra-teal"
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18, delay: index * 0.1 }}
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.span>
                <h3 className="mb-3 text-2xl font-black text-skyra-ink">{step.title}</h3>
                <p className="leading-7 text-slate-600">{step.copy}</p>
              </article>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Features() {
  return (
    <section id="features" className="section-shell bg-slate-50">
      <Reveal>
        <SectionHeading
          kicker="Features"
          title="Built for controlled exam sessions."
        />
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {features.map(({ title, copy, icon: Icon }, index) => (
          <Reveal key={title} delay={index * 0.08}>
            <TiltCard>
              <article className="card-base h-full p-6">
                <motion.div
                  className="mb-7 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white text-skyra-teal shadow-sm"
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                >
                  <Icon size={24} aria-hidden="true" />
                </motion.div>
                <h3 className="mb-3 text-2xl font-black text-skyra-ink">{title}</h3>
                <p className="leading-7 text-slate-600">{copy}</p>
              </article>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Security() {
  return (
    <section id="security" className="bg-skyra-charcoal px-5 py-20 text-white md:px-10 md:py-24 xl:px-16">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            dark
            kicker="Security"
            title="Blocks common exam escape paths."
          />
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2">
          {securityItems.map((item, index) => (
            <Reveal key={item} delay={index * 0.04}>
              <div className="flex h-full gap-3 rounded-xl border border-white/10 bg-white/5 p-5 text-sm font-black leading-6 text-white/90 backdrop-blur-md transition-all duration-300 hover:border-skyra-teal/40 hover:bg-white/10 hover:-translate-y-0.5 shadow-2xl">
                <CheckCircle2 className="mt-0.5 shrink-0 text-skyra-teal" size={20} aria-hidden="true" />
                {item}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Support() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  const inputCls = 'w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-skyra-ink placeholder-slate-400 outline-none transition-all duration-200 focus:border-skyra-teal/60 focus:ring-2 focus:ring-skyra-teal/20'

  return (
    <section id="support" className="relative overflow-hidden bg-white px-5 py-10 md:px-10 xl:px-16">
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/4 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-skyra-teal/6 blur-[140px]" />
        <div className="absolute right-0 bottom-0 h-[300px] w-[400px] rounded-full bg-skyra-mint/60 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[400px_1fr] lg:gap-12 lg:items-start">

          <Reveal>
            <div className="rounded-2xl border border-sky-200 bg-sky-50 p-6 shadow-soft">
              <h2 className="mb-1 text-2xl font-black leading-tight text-skyra-ink md:text-3xl">
                Get in touch
              </h2>
              <p className="mb-6 text-sm leading-relaxed text-slate-500">
                Reach the Skyra team — we respond quickly.
              </p>

              {/* Contact details */}
              <div className="grid gap-2">
                {[
                  { href: 'mailto:praveenc2212@gmail.com', label: 'praveenc2212@gmail.com', icon: Mail },
                  { href: 'mailto:dhanudanush2005@gmail.com', label: 'dhanudanush2005@gmail.com', icon: Mail },
                  { href: 'tel:+919344272090', label: '+91 93442 72090', icon: Phone },
                  { href: 'tel:+916369396471', label: '+91 63693 96471', icon: Phone },
                ].map(({ href, label, icon: Icon }) => (
                  <a key={href} href={href} className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 transition hover:border-skyra-teal/40 hover:text-skyra-teal hover:bg-skyra-mint/30 shadow-sm">
                    <Icon size={14} className="shrink-0 text-skyra-teal" /> {label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* ── Right: Contact form ── */}
          <Reveal delay={0.12}>
            <div>
              <h3 className="mb-4 text-2xl font-black text-skyra-ink md:text-3xl">Contact Us</h3>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    className="flex flex-col items-center justify-center rounded-2xl border border-skyra-teal/30 bg-skyra-mint/40 py-20 text-center"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.35 }}
                  >
                    <CheckCircle2 size={48} className="mb-4 text-skyra-teal" />
                    <p className="text-xl font-black text-skyra-ink">Message sent!</p>
                    <p className="mt-2 text-sm text-slate-500">We'll get back to you soon.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="grid gap-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <input type="text" name="name" value={form.name} onChange={handleChange}
                      placeholder="Name *" required className={inputCls} />

                    <div className="grid grid-cols-2 gap-4">
                      <input type="email" name="email" value={form.email} onChange={handleChange}
                        placeholder="Email *" required className={inputCls} />
                      <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                        placeholder="Phone *" className={inputCls} />
                    </div>

                    <input type="text" name="subject" value={form.subject} onChange={handleChange}
                      placeholder="Subject" className={inputCls} />

                    <textarea name="message" value={form.message} onChange={handleChange}
                      placeholder="Description *" required rows={3}
                      className={`${inputCls} resize-none`} />

                    <div className="flex justify-end">
                      <motion.button
                        type="submit"
                        className="primary-action min-w-36 px-8 py-3.5 text-sm font-black uppercase tracking-widest"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        Submit
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-skyra-charcoal px-5 py-6 text-white/70 md:px-10 xl:px-16">
      <div className="mx-auto flex max-w-7xl xl:max-w-[1360px] justify-center text-center">
        <p className="m-0">&copy; 2026 Skyra. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <ProofStrip />
        <Downloads />
        <Guides />
        <Workflow />
        <Features />
        <Security />
        <Support />
      </main>
      <Footer />
    </>
  )
}
