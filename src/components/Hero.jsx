import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function Hero() {
  const container = useRef(null)
  const textRef = useRef(null)
  const layer1 = useRef(null)
  const layer2 = useRef(null)
  const layer3 = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    })

    // Parallax layers
    tl.to(layer1.current, { y: '50%', ease: 'none' }, 0)
    tl.to(layer2.current, { y: '30%', ease: 'none' }, 0)
    tl.to(layer3.current, { y: '10%', ease: 'none' }, 0)
    
    // Text fade and scale
    tl.to(textRef.current, {
      y: '100%',
      opacity: 0,
      scale: 0.8,
      ease: 'none'
    }, 0)

  }, { scope: container })

  return (
    <section 
      ref={container} 
      id="hero" 
      className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-gradient-to-b from-[#050816] to-[#0a1128]"
    >
      {/* Background Sky & Stars */}
      <div 
        ref={layer1} 
        className="absolute inset-0 w-full h-[150%] bg-[url('https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?q=80&w=3000&auto=format&fit=crop')] bg-cover bg-center opacity-30" 
      />
      
      {/* Middle Layer (e.g. Glowing Orb / Sun / Moon) */}
      <div 
        ref={layer2} 
        className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-r from-[--color-primary] to-[--color-purple] blur-[120px] opacity-40 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
      />

      {/* Text Content */}
      <div ref={textRef} className="relative z-10 text-center px-4">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tighter mb-6 text-gradient drop-shadow-2xl">
          SCROLL INTO <br/> THE UNKNOWN
        </h1>
        <p className="text-xl md:text-2xl font-light text-gray-300 tracking-wide">
          Every scroll reveals a new dimension.
        </p>
      </div>

      {/* Foreground Mountains / Fog using SVG and CSS */}
      <div 
        ref={layer3}
        className="absolute bottom-[-10%] w-full h-1/2 bg-gradient-to-t from-[#050816] via-[#050816]/80 to-transparent z-20"
      >
        <svg preserveAspectRatio="none" viewBox="0 0 1200 120" className="absolute top-[-50px] w-full h-[100px] fill-[#050816]">
          <path d="M0 0v46.29c47.79 22.2 103.59 32.17 158 28 70.36-5.37 136.33-33.31 206.8-37.5 73.84-4.36 147.54 16.88 218.2 35.26 69.27 18 138.3 24.88 209.4 13.08 36.15-6 69.85-17.84 104.45-29.34C989.49 25 1113-14.29 1200 52.47V0z" opacity=".25"/>
          <path d="M0 0v15.81c13 21.11 27.64 41.05 47.69 56.24C99.41 111.27 165 111 224.58 91.58c31.15-10.15 60.09-26.07 89.67-39.8 40.92-19 84.73-46 130.83-49.67 36.26-2.85 70.9 9.42 98.6 31.56 31.77 25.39 62.32 62 103.63 73 40.44 10.79 81.35-6.69 119.13-24.28s75.16-39 116.92-43.05c59.73-5.85 113.28 22.88 168.9 38.84 30.2 8.66 59 6.17 87.09-7.5V0z" opacity=".5"/>
          <path d="M0 0v73.51c45.08-16.14 91.36-32.55 137.93-35.31 52.92-3.13 103.88 18.66 156.4 33.37 50.1 14 102.3 26.54 154 28.53 43.18 1.66 84.88-10.63 125.75-23.75 35.85-11.53 71-23.36 109.1-27 49-4.7 97.43 17 143.23 37.89 44.53 20.31 89.9 44.5 140.23 45.45 40.94.77 82.26-11.37 122.37-23.71 42.17-13 84.73-25.5 128.61-31.54 39.4-5.38 79.44-5.38 120-1V0z"/>
        </svg>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
        <div className="w-1 h-16 bg-white/20 rounded-full overflow-hidden relative">
          <div className="w-full h-1/2 bg-[--color-primary] absolute top-0 left-0 animate-[scrolldown_2s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  )
}
