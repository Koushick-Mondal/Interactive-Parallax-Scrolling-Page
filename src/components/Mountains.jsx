import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function Mountains() {
  const container = useRef(null)
  const bgMountains = useRef(null)
  const fgMountains = useRef(null)
  const clouds = useRef(null)
  const textRef = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    })

    tl.to(bgMountains.current, { y: '15%', ease: 'none' }, 0)
    tl.to(fgMountains.current, { y: '-10%', ease: 'none' }, 0)
    tl.to(clouds.current, { x: '20%', ease: 'none' }, 0)
    tl.from(textRef.current, { scale: 0.8, opacity: 0, ease: 'power2.out' }, 0.3)
  }, { scope: container })

  return (
    <section 
      ref={container}
      id="mountains"
      className="relative w-full h-[150vh] bg-[#e0e5ec] overflow-hidden flex items-center justify-center"
    >
      {/* Sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#8ca8d9] to-[#d6e0f0]" />

      {/* Sun */}
      <div className="absolute top-[10%] left-[20%] w-[300px] h-[300px] bg-white rounded-full blur-[80px] opacity-80 mix-blend-overlay" />

      {/* Clouds Layer */}
      <div ref={clouds} className="absolute inset-0 w-[150%] opacity-50 flex items-start pt-[10%] gap-[10%]">
        {[...Array(4)].map((_, i) => (
          <div key={`cloud-${i}`} className="w-[400px] h-[100px] bg-white rounded-full blur-2xl opacity-70 mt-10" />
        ))}
      </div>

      {/* Background Mountains */}
      <div ref={bgMountains} className="absolute bottom-0 w-full h-[60%] flex justify-between items-end opacity-40">
        <div className="w-0 h-0 border-l-[40vw] border-l-transparent border-r-[40vw] border-r-transparent border-b-[60vh] border-b-[#4b6584]" />
        <div className="w-0 h-0 border-l-[50vw] border-l-transparent border-r-[50vw] border-r-transparent border-b-[80vh] border-b-[#4b6584] -ml-[30vw]" />
      </div>

      {/* Content */}
      <div ref={textRef} className="relative z-30 text-center px-4 mix-blend-exclusion">
        <h2 className="text-6xl md:text-8xl font-bold uppercase mb-4 text-white">
          Ascend
        </h2>
        <p className="text-xl md:text-2xl font-light text-gray-200">
          Reach the peaks where the air is thin and the vision is clear.
        </p>
      </div>

      {/* Foreground Mountains */}
      <div ref={fgMountains} className="absolute -bottom-20 w-full h-[50%] flex justify-center items-end z-40">
        <div className="w-0 h-0 border-l-[60vw] border-l-transparent border-r-[60vw] border-r-transparent border-b-[50vh] border-b-[#2c3e50]" />
        
        {/* Fog overlay */}
        <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-white/40 to-transparent blur-md" />
      </div>
      
      {/* Wind Particles */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div 
            key={`wind-${i}`}
            className="absolute h-[2px] bg-white/40 rounded-full animate-[wind_3s_linear_infinite]"
            style={{
              width: Math.random() * 100 + 50 + 'px',
              top: Math.random() * 100 + '%',
              left: '-10%',
              animationDuration: `${Math.random() * 2 + 2}s`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </section>
  )
}
