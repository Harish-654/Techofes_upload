import React, { useEffect, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import AuroraBackground from './AuroraBackground';

gsap.registerPlugin(ScrollTrigger, SplitText);

const Hero79 = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create(".hero-title2", {
      type: "chars",
    });
    
    const herotl = gsap.timeline({
      delay: 0.5,
    });
    
    herotl.from(
      titleSplit.chars,
      {
        yPercent: 300,
        stagger: 0.03,
        ease: "power2.out",
      },
      "-=0.5"
    );
  });

  return (
    <section className='relative min-h-dvh z-10 overflow-hidden'>
      {/* Aurora Background */}
      <AuroraBackground themeColor="default" />
      
      {/* Gradient overlay */}
      <div className='absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30 z-3'></div>
      
      {/* Wave shapes at bottom */}
      <div className='absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black/20 via-transparent to-transparent'>
        <svg className='absolute bottom-0 left-0 right-0 w-full h-32 text-black/10' viewBox='0 0 1440 120' preserveAspectRatio='none'>
          <path d='M0,40 Q360,20 720,40 T1440,40 L1440,120 L0,120 Z' fill='currentColor'></path>
        </svg>
      </div>

    <div className='relative flex-center h-dvh z-20'>
        <div className='flex flex-col items-center justify-center gap-2 sm:gap-4 px-4 sm:px-0'>
            <div className='flex flex-col sm:flex-row justify-center items-center z-30 hero-container2 gap-0 lg:gap-4'>
                <div className='text-4xl sm:text-6xl lg:text-[10rem] text-[#eff2ff] hero-title2 leading-none italic font-bold' style={{ fontFamily: 'Geist Sans, sans-serif', fontWeight: '700' }}>
                TECHOFES
                </div>
                <div className='font-thunder-black text-[#eff2ff] text-4xl sm:text-6xl lg:text-[18rem] numbersn leading-none'>
                79
                </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center space-x-0 sm:space-x-12 gap-2 sm:gap-0" style={{ marginTop: '-0.5rem' }}>
                <div className="h-[1px] w-16 sm:w-32 bg-gradient-to-r from-transparent to-white/60 hidden sm:block"></div>
                <p className="text-white/80 text-xs md:text-sm tracking-[0.3em] uppercase font-light">
                    Aurora Edition • SAAS
                </p>
                <div className="h-[1px] w-16 sm:w-32 bg-gradient-to-l from-transparent to-white/60 hidden sm:block"></div>
            </div>
        </div>
        </div>
    </section>
  );
};

export default Hero79;