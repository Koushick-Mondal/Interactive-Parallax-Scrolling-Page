import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function FutureCity() {
  const container = useRef(null)
  const bgBuildings = useRef(null)
  const fgHolograms = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    })

    tl.to(bgBuildings.current, { y: '20%', ease: 'none' }, 0)
    tl.to(fgHolograms.current, { y: '-40%', ease: 'none' }, 0)
  }, { scope: container })

  return (
    <section 
      ref={container}
      id="future-city"
      className="relative w-full h-[150vh] bg-[#020024] overflow-hidden flex items-center justify-center"
    >
      {/* Background Gradient & Light Beams */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#090979] to-[#020024]" />
      <div className="absolute top-0 left-1/4 w-[10%] h-[200%] bg-gradient-to-b from-[#00d4ff]/20 to-transparent rotate-[30deg] blur-2xl origin-top" />
      <div className="absolute top-0 right-1/4 w-[15%] h-[200%] bg-gradient-to-b from-[#ff00a0]/20 to-transparent rotate-[-20deg] blur-2xl origin-top" />

      {/* Rain / Matrix code drops */}
      <div className="absolute inset-0 z-10 overflow-hidden opacity-30">
        {[...Array(40)].map((_, i) => (
          <div 
            key={`rain-${i}`}
            className="absolute w-[1px] h-20 bg-gradient-to-b from-transparent via-[#00d4ff] to-transparent animate-[raindrop_1s_linear_infinite]"
            style={{
              left: Math.random() * 100 + '%',
              top: '-10%',
              animationDuration: `${Math.random() * 0.5 + 0.5}s`,
              animationDelay: `${Math.random()}s`
            }}
          />
        ))}
      </div>

      {/* Background Skyline */}
      <div ref={bgBuildings} className="absolute bottom-0 w-full h-[70%] z-20 flex items-end opacity-80">
        <div className="w-[15%] h-[80%] bg-[#020024] border-t-2 border-r-2 border-[#ff00a0]/30 shadow-[0_0_15px_rgba(255,0,160,0.2)]" />
        <div className="w-[20%] h-[60%] bg-[#020024] border-t-2 border-[#00d4ff]/30 shadow-[0_0_15px_rgba(0,212,255,0.2)] -ml-[5%]" />
        <div className="w-[10%] h-[90%] bg-[#020024] border-t-2 border-l-2 border-[#ff00a0]/30 -ml-[5%]" />
        <div className="w-[25%] h-[50%] bg-[#020024] border-t-2 border-[#00d4ff]/30 shadow-[0_0_20px_rgba(0,212,255,0.3)] ml-[10%]" />
        <div className="w-[30%] h-[75%] bg-[#020024] border-t-2 border-[#ff00a0]/30 -ml-[10%]" />
      </div>

      {/* Content */}
      <div className="relative z-30 text-center max-w-4xl px-4">
        <h2 className="text-6xl md:text-8xl font-bold uppercase mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#ff00a0] drop-shadow-[0_0_10px_rgba(255,0,160,0.5)]">
          Neon Horizons
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 font-light glassmorphism px-8 py-4 rounded-xl border-[#00d4ff]/20 border">
          Where data streams flow like rivers and reality is augmented.
        </p>
      </div>

      {/* Foreground Holograms & Flying Cars */}
      <div ref={fgHolograms} className="absolute inset-0 z-40 pointer-events-none">
        <div className="absolute top-[30%] left-[10%] text-6xl font-space font-bold text-[#00d4ff]/20 animate-pulse tracking-widest rotate-90 origin-left">
          SYNDICATE
        </div>
        <div className="absolute bottom-[20%] right-[10%] w-64 h-64 border-[4px] border-[#ff00a0]/20 rounded-full flex items-center justify-center animate-[spin_10s_linear_infinite]">
          <div className="w-48 h-48 border-[2px] border-[#00d4ff]/20 rounded-full" />
        </div>
        
        {/* Flying car */}
        <div className="absolute top-[40%] w-12 h-2 bg-[#00d4ff] rounded-full shadow-[0_0_20px_#00d4ff] animate-[wind_4s_linear_infinite]" style={{ animationDuration: '6s', animationDelay: '1s' }} />
        <div className="absolute top-[60%] w-8 h-1 bg-[#ff00a0] rounded-full shadow-[0_0_20px_#ff00a0] animate-[wind_4s_linear_infinite_reverse]" style={{ animationDuration: '5s' }} />
      </div>
    </section>
  )
}
