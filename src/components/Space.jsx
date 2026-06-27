import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { IoRocketOutline } from 'react-icons/io5'
import { TbSatellite } from 'react-icons/tb'

export default function Space() {
  const container = useRef(null)
  const bg = useRef(null)
  const planets = useRef(null)
  const fg = useRef(null)
  const rocket = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    })

    tl.to(bg.current, { rotation: 15, scale: 1.2, ease: 'none' }, 0)
    tl.to(planets.current, { y: '30%', ease: 'none' }, 0)
    tl.to(fg.current, { y: '-40%', ease: 'none' }, 0)
    tl.fromTo(rocket.current, 
      { y: '50vh', x: '-20vw', rotation: -45 }, 
      { y: '-50vh', x: '50vw', rotation: 0, ease: 'none' }, 0)
  }, { scope: container })

  return (
    <section 
      ref={container}
      id="space"
      className="relative w-full h-[150vh] bg-black overflow-hidden flex items-center justify-center"
    >
      {/* Background Stars & Nebula */}
      <div ref={bg} className="absolute inset-0 w-[120%] h-[120%] -left-[10%] -top-[10%]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/40 via-black to-black" />
        
        {/* Stars */}
        {[...Array(100)].map((_, i) => (
          <div 
            key={`star-${i}`}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 3 + 'px',
              height: Math.random() * 3 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              opacity: Math.random(),
              boxShadow: `0 0 ${Math.random() * 5 + 2}px white`
            }}
          />
        ))}

        {/* Nebula blob */}
        <div className="absolute top-[20%] left-[60%] w-[40vw] h-[40vw] bg-[#7C3AED] rounded-full blur-[100px] opacity-30 mix-blend-screen" />
        <div className="absolute bottom-[20%] right-[60%] w-[30vw] h-[30vw] bg-[#00F5FF] rounded-full blur-[120px] opacity-20 mix-blend-screen" />
      </div>

      {/* Planets Layer */}
      <div ref={planets} className="absolute inset-0 z-10 pointer-events-none">
        {/* Large gas giant */}
        <div className="absolute top-[10%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-tr from-[#F97316] via-[#7C3AED] to-black opacity-80 shadow-[inset_-20px_-20px_50px_rgba(0,0,0,0.8)]" />
        {/* Small moon */}
        <div className="absolute top-[35%] right-[40%] w-[5vw] h-[5vw] rounded-full bg-gray-400 shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.8)]" />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-4xl px-4">
        <h2 className="text-6xl md:text-8xl font-bold uppercase mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] to-[#94A3B8] drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] tracking-widest">
          The Void
        </h2>
        <p className="text-xl md:text-2xl text-gray-400 font-light tracking-wide">
          Silence is the loudest sound when you are lightyears from home.
        </p>
      </div>

      {/* Foreground Interactive / Moving Elements */}
      <div ref={fg} className="absolute inset-0 z-30 pointer-events-none">
        {/* Satellite */}
        <div className="absolute bottom-[30%] left-[20%] text-white/50 animate-[floatUp_20s_linear_infinite] flex flex-col items-center">
          <TbSatellite size={64} className="animate-[spin_20s_linear_infinite]" />
          <div className="w-[1px] h-32 bg-gradient-to-b from-white/50 to-transparent mt-2" />
        </div>
      </div>

      {/* Rocket */}
      <div ref={rocket} className="absolute z-40 text-[#00F5FF]">
        <IoRocketOutline size={80} className="drop-shadow-[0_0_15px_#00F5FF]" />
        {/* Rocket exhaust */}
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-4 h-16 bg-gradient-to-b from-[#F97316] to-transparent blur-sm rounded-full" />
      </div>
    </section>
  )
}
