import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: '58%', label: 'Increase in client retention rate' },
  { value: '23%', label: 'Decrease in project turnaround time' },
  { value: '27%', label: 'Increase in conversion rates' },
  { value: '40%', label: 'Decrease in bounce rates' },
]

const headline = 'WELCOME ITZFIZZ'.split('')

export default function HeroSection() {
  const sectionRef = useRef(null)
  const carRef = useRef(null)
  const headlineRef = useRef(null)
  const statsRef = useRef(null)
  const glowRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── INTRO ANIMATION ──────────────────────────────────────────
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // Letters stagger in
      tl.from('.hero-letter', {
        opacity: 0,
        y: 60,
        rotateX: -90,
        stagger: 0.04,
        duration: 0.8,
        transformOrigin: 'bottom center',
      })

      // Stats stagger in
      tl.from('.stat-item', {
        opacity: 0,
        y: 40,
        stagger: 0.12,
        duration: 0.7,
      }, '-=0.3')

      // Car slides in from right
      tl.from(carRef.current, {
        x: '120%',
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
      }, '-=0.9')

      // Glow pulses in
      tl.from(glowRef.current, {
        opacity: 0,
        scale: 0.5,
        duration: 1.4,
        ease: 'power2.out',
      }, '-=1.2')

      // ── SCROLL ANIMATION ─────────────────────────────────────────
      // Pin the hero section while we animate
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=150%',
        pin: containerRef.current,
        pinSpacing: true,
      })

      // Car drives across screen based on scroll
      gsap.to(carRef.current, {
        x: '-130vw',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=150%',
          scrub: 1.5,
        },
      })

      // Subtle car scale + lift on scroll
      gsap.to(carRef.current, {
        y: -30,
        scale: 1.06,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=75%',
          scrub: 2,
          yoyo: true,
        },
      })

      // Headline fades and scales out
      gsap.to(headlineRef.current, {
        opacity: 0,
        y: -60,
        scale: 0.92,
        ease: 'power2.in',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '20% top',
          end: '60% top',
          scrub: 1,
        },
      })

      // Stats fade out
      gsap.to(statsRef.current, {
        opacity: 0,
        y: 40,
        ease: 'power2.in',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '15% top',
          end: '55% top',
          scrub: 1,
        },
      })

      // Glow moves with car
      gsap.to(glowRef.current, {
        x: '-100vw',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=150%',
          scrub: 2,
        },
      })

      // Speed lines appear on scroll
      gsap.to('.speed-line', {
        scaleX: 1,
        opacity: 0.6,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=80%',
          scrub: 1,
        },
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative" style={{ height: '250vh' }}>
      <div
        ref={containerRef}
        className="relative w-full h-screen overflow-hidden bg-[#080808] flex flex-col"
        style={{ willChange: 'transform' }}
      >
        {/* Background grid */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808] pointer-events-none z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-transparent to-[#080808] pointer-events-none z-10" />

        {/* Noise texture */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none z-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Speed lines */}
        <div className="absolute left-0 right-0 top-[58%] z-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="speed-line absolute h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"
              style={{
                top: `${i * 6 - 20}px`,
                left: '0',
                right: '0',
                transform: 'scaleX(0)',
                transformOrigin: 'left center',
                opacity: 0,
              }}
            />
          ))}
        </div>

        {/* Glow behind car */}
        <div
          ref={glowRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"
          style={{
            width: '600px',
            height: '200px',
            background: 'radial-gradient(ellipse at center, rgba(255, 80, 30, 0.25) 0%, rgba(255, 120, 50, 0.1) 40%, transparent 70%)',
            filter: 'blur(20px)',
          }}
        />

        {/* ── HEADLINE ── */}
        <div
          ref={headlineRef}
          className="absolute top-0 left-0 right-0 z-20 flex justify-center pt-16 px-8"
        >
          <h1 className="flex flex-wrap justify-center gap-x-[0.15em] gap-y-2">
            {'WELCOME'.split('').map((char, i) => (
              <span
                key={`w-${i}`}
                className="hero-letter inline-block text-[clamp(2.5rem,7vw,7rem)] font-black tracking-[0.3em] text-white"
                style={{
                  fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                  textShadow: '0 0 40px rgba(255,255,255,0.1)',
                }}
              >
                {char}
              </span>
            ))}
            <span className="hero-letter inline-block text-[clamp(2.5rem,7vw,7rem)] font-black tracking-[0.3em] text-white/10 mx-4"
              style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}>
              ×
            </span>
            {'ITZFIZZ'.split('').map((char, i) => (
              <span
                key={`f-${i}`}
                className="hero-letter inline-block text-[clamp(2.5rem,7vw,7rem)] font-black tracking-[0.3em]"
                style={{
                  fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                  background: 'linear-gradient(135deg, #ff6b35 0%, #ff9500 50%, #ffcc00 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 0 20px rgba(255, 107, 53, 0.6))',
                }}
              >
                {char}
              </span>
            ))}
          </h1>
        </div>

        {/* ── CAR IMAGE ── */}
        <div
          ref={carRef}
          className="absolute z-20"
          style={{
            top: '35%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'clamp(500px, 65vw, 900px)',
            willChange: 'transform',
          }}
        >
          {/* Reflection/shadow under car */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-4"
            style={{
              width: '80%',
              height: '40px',
              background: 'radial-gradient(ellipse at center, rgba(255,100,30,0.4) 0%, transparent 70%)',
              filter: 'blur(8px)',
            }}
          />
          <img
            src="https://raw.githubusercontent.com/paraschaturvedi/car-scroll-animation/main/McLaren%20720S%202022%20top%20view.png"
            alt="McLaren 720S"
            className="w-full h-auto object-contain drop-shadow-2xl"
            style={{
              filter: 'drop-shadow(0 20px 40px rgba(255, 100, 30, 0.3)) drop-shadow(0 0 80px rgba(0,0,0,0.8))',
            }}
            onError={(e) => {
              // Fallback: render a stylized car placeholder
              e.target.style.display = 'none'
              e.target.parentNode.querySelector('.car-fallback').style.display = 'flex'
            }}
          />
          {/* Fallback car visual */}
          <div className="car-fallback hidden w-full h-48 items-center justify-center">
            <div className="relative">
              <div className="w-72 h-20 bg-gradient-to-r from-orange-600 to-yellow-400 rounded-full opacity-90"
                style={{ clipPath: 'polygon(5% 60%, 20% 10%, 50% 0%, 80% 10%, 95% 60%, 100% 100%, 0% 100%)' }} />
              <div className="absolute -bottom-2 left-4 w-16 h-16 rounded-full border-4 border-gray-400 bg-gray-800" />
              <div className="absolute -bottom-2 right-4 w-16 h-16 rounded-full border-4 border-gray-400 bg-gray-800" />
            </div>
          </div>
        </div>

        {/* ── STATS ── */}
        <div
          ref={statsRef}
          className="absolute bottom-0 left-0 right-0 z-20 pb-10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="stat-item bg-[#080808] px-6 py-6 flex flex-col gap-1 group hover:bg-white/[0.03] transition-colors duration-300"
              >
                <span
                  className="text-[clamp(2rem,4vw,3.5rem)] font-black leading-none"
                  style={{
                    fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                    background: 'linear-gradient(135deg, #ff6b35, #ffcc00)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {stat.value}
                </span>
                <span className="text-white/40 text-xs tracking-widest uppercase leading-tight">
                  {stat.label}
                </span>
                <div className="mt-2 h-px bg-gradient-to-r from-orange-500/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            ))}
          </div>
        </div>

        {/* Corner decoration */}
        <div className="absolute top-6 left-6 z-30 opacity-30">
          <div className="w-8 h-8 border-t-2 border-l-2 border-orange-500" />
        </div>
        <div className="absolute top-6 right-6 z-30 opacity-30">
          <div className="w-8 h-8 border-t-2 border-r-2 border-orange-500" />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 opacity-30">
          <span className="text-white text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white to-transparent animate-pulse" />
        </div>

      </div>
    </section>
  )
}