import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import AuroraBackground from './AuroraBackground';

gsap.registerPlugin(SplitText);

const Team = () => {
  const teamImages = [
    { image: 'Techofes 78 x GT_Day2 Nite (1111).jpg.jpeg', name: 'Name', domain: 'Office Bearer' },
    { image: 'Techofes 78 x GT_Day2 Nite (1366).jpg.jpeg', name: 'Name', domain: 'Office Bearer' },
    { image: 'Techofes 78 x GT_Day2 Nite (1385).jpg.jpeg', name: 'Name', domain: 'Office Bearer' },
    { image: 'Techofes 78 x GT_Day2 Nite (1563).jpg.jpeg', name: 'Name', domain: 'Office Bearer' },
    { image: 'Techofes 78 x GT_Day2 Nite (666).jpg.jpeg', name: 'Name', domain: 'Office Bearer' },
    { image: 'Techofes 78 x GT_Day2 Nite (704).jpg.jpeg', name: 'Name', domain: 'Office Bearer' },
    { image: 'Techofes 78 x GT_Day2 Nite (815).jpg.jpeg', name: 'Name', domain: 'Student Director' },
    { image: 'Techofes 78 x GT_Day2 Nite (972).jpg.jpeg', name: 'Name', domain: 'Student Director' },
    { image: "Techofes'78 Conccert Nite X GT-0109.jpg.jpeg", name: 'Name', domain: 'Student Director' },
    { image: "Techofes'78 Conccert Nite X GT-0607.jpg.jpeg", name: 'Name', domain: 'Student Director' },
    { image: "Techofes'78 Day 3 Nite X GT-1428.jpg.jpeg", name: 'Name', domain: 'Student Director' },
  ];

  const officeBearers = teamImages.slice(0, 6);
  const studentDirectors = teamImages.slice(6);

  useGSAP(() => {
    const titleSplit = SplitText.create(".team-title", {
      type: "chars",
    });
    
    const tl = gsap.timeline({
      delay: 0.3,
    });
    
    tl.from(
      titleSplit.chars,
      {
        yPercent: 300,
        stagger: 0.02,
        ease: "power2.out",
      },
      "-=0.3"
    );

    // Fade in cards
    gsap.from(".team-card", {
      opacity: 0,
      y: 30,
      stagger: 0.05,
      duration: 0.8,
      delay: 1,
      ease: "power2.out"
    });
  });

  return (
    <section className="relative w-full bg-gray-950 text-white overflow-x-hidden">
      {/* Aurora Background - Fixed to viewport */}
      <div className="fixed inset-0 z-0">
        <AuroraBackground themeColor="nebula" />
        
        {/* Gradient overlay */}
        <div className='absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/30'></div>
      </div>

      <div className='relative z-10'>
        {/* Header */}
        <div className='border-b border-gray-800/50 p-8'>
          <div className='max-w-7xl mx-auto flex justify-between items-center'>
            <div className='flex items-center gap-2'>
              <h2 className='text-lg font-semibold tracking-widest text-cyan-400'>TECHOFES 79</h2>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className='p-8'>
          <div className='max-w-7xl mx-auto'>
            
            {/* Title Section */}
            <div className='text-center mb-16'>
              <h1 className='team-title text-5xl md:text-6xl font-serif italic text-white mb-6'>
                THE MINDS BEHIND THE MAGIC
              </h1>
              <p className='text-gray-400 tracking-widest uppercase text-sm'>
                Crafting the legacy of <span className='text-cyan-400'>South India's</span>
              </p>
              <p className='text-gray-400 tracking-widest uppercase text-sm'>
                <span className='text-cyan-400'>largest</span> cultural festival.
              </p>
            </div>

            {/* Gallery Section */}
            <div className='gallery-container'>
              {/* Office Bearers Section */}
              <div className='mb-20'>
                <h3 className='text-center uppercase tracking-widest text-cyan-400 text-sm font-semibold mb-12'>Office Bearers</h3>
                <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                  {officeBearers.map((item, idx) => (
                    <div
                      key={idx}
                      className='team-card group'
                    >
                      <div className='rounded-2xl overflow-hidden cursor-pointer h-64 mb-4'>
                        <img
                          src={`/images/img/${item.image}`}
                          alt={item.name}
                          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                          loading='lazy'
                        />
                      </div>
                      <div className='text-center px-2'>
                        <p className='text-lg font-serif italic text-white'>{item.name}</p>
                        <p className='text-xs uppercase tracking-widest text-cyan-400 mt-1'>{item.domain}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Student Directors Section */}
              <div>
                <h3 className='text-center uppercase tracking-widest text-cyan-400 text-sm font-semibold mb-12'>Student Directors</h3>
                <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                  {studentDirectors.map((item, idx) => (
                    <div
                      key={idx}
                      className='team-card group'
                    >
                      <div className='rounded-2xl overflow-hidden cursor-pointer h-64 mb-4'>
                        <img
                          src={`/images/img/${item.image}`}
                          alt={item.name}
                          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                          loading='lazy'
                        />
                      </div>
                      <div className='text-center px-2'>
                        <p className='text-lg font-serif italic text-white'>{item.name}</p>
                        <p className='text-xs uppercase tracking-widest text-cyan-400 mt-1'>{item.domain}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className='border-t border-gray-800/50 p-8 mt-16'>
          <div className='max-w-7xl mx-auto flex justify-between items-center text-xs text-gray-500'>
            <div className='flex items-center gap-2'>
              <div className='w-3 h-3 bg-cyan-400 rotate-45'></div>
              <p>TECHOFES 79</p>
            </div>
            <div className='flex gap-8'>
              <a href='#' className='hover:text-cyan-400 transition'>hub</a>
              <a href='#' className='hover:text-cyan-400 transition'>public</a>
              <a href='#' className='hover:text-cyan-400 transition'>groups</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
