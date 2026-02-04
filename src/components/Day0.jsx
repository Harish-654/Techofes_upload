"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const AuroraSection = () => {
  const container = useRef(null);
  const a1 = useRef(null);
  const a2 = useRef(null);
  const a3 = useRef(null);

  useGSAP(
    () => {
      gsap.set([a1.current, a2.current, a3.current], {
        willChange: "transform",
      });

      gsap.to(a1.current, {
        x: 120,
        y: -80,
        scale: 1.25,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(a2.current, {
        x: -140,
        y: 100,
        scale: 1.35,
        duration: 16,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(a3.current, {
        x: 100,
        y: 140,
        scale: 1.2,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Scroll animation from Timer page
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".aurora-content",
          start: "1% top",
          end: "bottom top",
          scrub: true,
        },
      });
      
      scrollTl.to(".aurora-content", {
        rotate: 7,
        scale: 0.9,
        yPercent: 30,
        ease: "power1.inOut",
      });
    },
    { scope: container }
  );

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 40;
      const y = (clientY / window.innerHeight - 0.5) * 40;
      
      if (a1.current && a2.current && a3.current) {
        [a1.current, a2.current, a3.current].forEach((blob, index) => {
          const speed = (index + 1) * 0.5;
          gsap.to(blob, {
            x: x * speed,
            y: y * speed,
            duration: 0.5,
            overwrite: false,
          });
        });
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={container}
      className="relative min-h-screen w-full overflow-hidden bg-[var(--bg-card)]"
    >
      {/* Aurora blobs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          ref={a1}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-pink-500 rounded-full blur-[100px] opacity-40 dark:opacity-30"
        />
        <div
          ref={a2}
          className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-cyan-400 rounded-full blur-[100px] opacity-40 dark:opacity-30"
        />
        <div
          ref={a3}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-400 rounded-full blur-[100px] opacity-40 dark:opacity-30"
        />
      </div>

      {/* Noise overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[url('/noise.png')] opacity-[0.04]" />

      {/* Content */}
      <div className="aurora-content relative z-10 flex min-h-screen flex-col items-center justify-center px-4 sm:px-6 text-center text-white">
        <p className="mb-4 text-sm sm:text-lg md:text-xl tracking-[0.35em] text-purple-300">
          TECHOFES
        </p>

        <h1 className="text-2xl sm:text-4xl md:text-7xl lg:text-9xl font-bold leading-tight">
          <span className="block bg-gradient-to-r from-[white] to-[#ceabff] bg-clip-text text-transparent">
           spans across
          </span>
          <span className="block bg-gradient-to-r from-[white] to-[#ceabff] bg-clip-text text-transparent">
            Four days
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-xs sm:text-sm md:text-base leading-relaxed text-slate-300">
          A celebration in every direction — This is what we waited for.<br/>
          A fest you don't scroll past.
        </p>

        <div className="mt-10 flex flex-wrap gap-2 sm:gap-6 text-xs tracking-widest text-slate-400 justify-center">
          <span>CREATE</span>
          <span className="hidden sm:inline">•</span>
          <span>CONNECT</span>
          <span className="hidden sm:inline">•</span>
          <span>EXPERIENCE</span>
        </div>
      </div>
    </section>
  );
};

export default AuroraSection;
