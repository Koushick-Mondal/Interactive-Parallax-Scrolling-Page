import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function Forest() {
  const container = useRef(null)
  const bgLayer = useRef(null)
  const midLayer = useRef(null)
  const fgLayer = useRef(null)
  const particles = useRef(null)
  
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    })

    tl.to(bgLayer.current, { y: '30%', ease: 'none' }, 0)
    tl.to(midLayer.current, { y: '10%', ease: 'none' }, 0)
    tl.to(fgLayer.current, { y: '-20%', ease: 'none' }, 0)
    tl.to(particles.current, { y: '-50%', ease: 'none' }, 0)
  }, { scope: container })

  return (
    <section 
      ref={container}
      id="forest"
      className="relative w-full h-[120vh] bg-[#021114] overflow-hidden flex items-center justify-center"
    >
      {/* Background layer (Fog and distant shapes) */}
      <div 
        ref={bgLayer}
        className="absolute inset-0 w-full h-[150%] bg-gradient-to-b from-[#050816] to-[#042421]"
      >
        {/* Sun rays */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#00F5FF]/10 via-transparent to-transparent opacity-60 mix-blend-screen" />
      </div>

      {/* Particles (Fireflies) */}
      <div ref={particles} className="absolute inset-0 z-10 w-full h-[150%]">
        {Array.from({ length: 30 }).map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-[#00F5FF] shadow-[0_0_10px_#00F5FF] animate-[pulse_3s_ease-in-out_infinite]"
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: `${Math.random() * 5}s`,
              opacity: Math.random() * 0.8 + 0.2
            }}
          />
        ))}
      </div>

      {/* Middle Layer (Abstract Trees / Columns) */}
      <div ref={midLayer} className="absolute inset-0 w-full h-[120%] z-20 flex justify-around items-end opacity-80">
        {[...Array(5)].map((_, i) => (
          <div 
            key={`tree-${i}`}
            className="w-[10vw] h-[80vh] rounded-t-full bg-gradient-to-t from-[#021114] to-[#0a3832] blur-sm"
            style={{ height: `${50 + Math.random() * 50}vh` }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-30 text-center max-w-4xl px-6">
        <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tight mb-4 text-[#00F5FF] drop-shadow-[0_0_20px_rgba(0,245,255,0.5)]">
          Whispering Woods
        </h2>
        <p className="text-lg md:text-xl text-gray-300 font-light">
          A bioluminescent sanctuary where the digital meets the organic.
        </p>
      </div>

      {/* Foreground Layer (Leaves/Branches overlay) */}
      <div ref={fgLayer} className="absolute -bottom-20 left-0 w-full h-1/2 z-40 bg-gradient-to-t from-[#021114] to-transparent pointer-events-none">
         {/* Abstract foreground silhouettes */}
         <div className="absolute bottom-0 left-[-10%] w-[40%] h-[150%] rounded-tr-full bg-[#010a0c] blur-md" />
         <div className="absolute bottom-0 right-[-10%] w-[50%] h-[120%] rounded-tl-full bg-[#010a0c] blur-md" />
      </div>
    </section>
  )
}
