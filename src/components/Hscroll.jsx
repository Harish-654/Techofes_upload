import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const Hscroll = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    const sections = gsap.utils.toArray(".panel");

    // --- Horizontal scroll ---
    gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        end: () => "+=" + window.innerWidth * (sections.length - 1),
        anticipatePin: 1,
      },
    });

    // --- SplitText ---
    const legacySplit = new SplitText(".legacy-content-1", {
      type: "words",
    });

    gsap.from(legacySplit.words, {
      yPercent: 150,
      opacity: 0,
      stagger: 0.05,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".legacy-content-1",
        containerAnimation: ScrollTrigger.getById(
          ScrollTrigger.getAll()[0]?.vars?.id
        ),
        start: "left center",
      },
    });
  });

  return (
    <div ref={containerRef} className="h-dvh overflow-hidden">
      <div className="flex h-dvh w-[600vw]">
        <section className="panel h-dvh w-screen flex flex-col justify-center items-center text-center">
          <div className="bg-[url('/images/stage-sing.jpg')] bg-center bg-cover absolute h-full w-full"></div>
          <div className="flex flex-col backdrop-blur-sm h-full w-full justify-center">
            <div className="text-5xl lg:text-9xl font-thunder-semi text-purple-50 mb-5 legacy-content-1">
              One of Asia's largest cultural festivals,<br />
              a symbol of tradition, creativity and unity
            </div>
            <div className="text-3xl lg:text-7xl font-thunder-semi text-purple-50 legacy-content-2 z-30">
              Bringing people together with music, art and experience <br />
              that transcends boundaries
            </div>
          </div>
        </section>

        <section className="panel h-dvh w-screen bg-bg">
          <div className="bg-[url('/images/techofes_stage.jpeg')] bg-cover h-screen bg-center relative">
            <div className="absolute m-20 ">
              <div className="text-5xl lg:text-7xl font-thunder-semi text-purple-50">Previously</div>
              <div className="text-5xl lg:text-7xl font-thunder-semi text-purple-50">On Techofes '78</div>
            </div>
            <div className="absolute top-11/12 left-3/5 text-7xl font-thunder-semi text-purple-50 lg:left-9/12 lg:top-9/12 lg:text-9xl">MUSIC</div>
          </div> 
        </section>
        <section className="panel h-dvh w-screen bg-blue-800">
          <div className="bg-[url('/images/techofes_dance.jpeg')] bg-cover h-screen bg-center relative">
            <div className="absolute m-20 text-9xl font-thunder-semi text-purple-50">
              DANCE
            </div>
          </div> 
        </section>
        <section className="panel h-dvh w-screen bg-blue-800">
          <div className="bg-[url('/images/red_building.jpeg')] bg-cover h-screen bg-center relative">
            <div className="absolute m-20 text-9xl font-thunder-semi text-purple-50">
              DANCE
            </div>
          </div> 
        </section>
        <section className="panel h-dvh w-screen bg-blue-800">
          <div className="bg-[url('/images/techofes_dance.jpeg')] bg-cover h-screen bg-center relative">
            <div className="absolute m-20 text-9xl font-thunder-semi text-purple-50">
              DANCE
            </div>
          </div> 
        </section>
        <section className="panel h-dvh w-screen bg-blue-800">
          <div className="bg-[url('/images/red_building.jpeg')] bg-cover h-screen bg-center relative">
            <div className="absolute m-20 text-9xl font-thunder-semi text-purple-50">
              DANCE
            </div>
          </div> 
        </section>
      </div>
    </div>
  );
};

export default Hscroll;
