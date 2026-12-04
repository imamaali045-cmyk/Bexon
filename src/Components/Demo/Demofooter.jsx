import { Button } from "flowbite-react";
import left from '../../images/footer-left.webp'
import right from '../../images/footer-right.webp'
import fg from '../../images/bg-common-2.webp'
import title from '../../images/title-badge-rounded.svg'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Fragment, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import btnlogo from '../../images/envato_logo.webp';


const Demofooter = () => {

gsap.registerPlugin(ScrollTrigger, useGSAP);
const badgeRef = useRef(null);
const headingRef = useRef(null);
const btnRef = useRef(null);
const circleRef = useRef(null);

useGSAP(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: headingRef.current,  
      start: 'top 90%',              
      toggleActions: 'play none none none',
   
    },
  });

  tl.from(badgeRef.current, {
      x: 30,
      opacity: 0,
      duration: 0.6,
      ease: 'power1.out',
  
    })
    .from(headingRef.current.querySelectorAll('.hd-char, .hd-circle'), {
      opacity: 0,
      duration: 0.6,
      stagger: 0.025,
      ease: 'power1.out',
    }, '<0.1')


    .fromTo(circleRef.current, 
  { scale: 0 },
  { 
    scale: 1, 
    opacity: 1, 
    duration: 0.6, 
     ease: 'power1.out',
    transformOrigin: "center center"
  }, 
  '<0.2'
)
    .from(btnRef.current, {
      opacity: 0,
      y: 19,
      duration: 0.6,
      ease: 'power2.out',
    }, '<0.3');
}, []);




      const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // har word whitespace-nowrap me: line sirf words ke beech se toot sakti hai, letters ke beech se nahi
  const renderWords = (text, key) =>
    text.split(' ').map((word, wi, arr) => (
      <Fragment key={key + wi}>
        <span className="whitespace-nowrap">
          {word.split('').map((ch, i) => (
            <span key={i} className="hd-char inline-block">{ch}</span>
          ))}
        </span>
        {wi < arr.length - 1 ? ' ' : null}
      </Fragment>
    ));

  return (
     <footer className="px-3 pb-4 pt-0 bg-[#e9efed]">
      <div className="relative overflow-hidden rounded-2xl  text-white"
      style={{ backgroundImage: `url(${fg})` }}
      
      >
        {/* soft glow behind the content */}
        <div className="pointer-events-none " />

        {/* Left mockup */}
        <img
          src={left}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-13 left-0 hidden w-[30%] max-w-[560px] select-none object-contain object-left-bottom lg:block"
          style={{
            maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 55%, transparent 100%)",
          }}
        />

        {/* Right mockup */}
        <img 
          src={right}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 right-0 hidden w-[34%] max-w-[500px] select-none object-contain object-right-bottom lg:block"
          style={{
            maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 55%, transparent 100%)",
          }}
        />

        {/* Center content */}
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pb-24 pt-24 text-center  sm:pt-32 lg:pb-32 lg:pt-40">
          {/* Badge */}
          <span ref={badgeRef} className="inline-flex items-center gap-2 rounded-sm border border-dashed border-white/25 px-4 py-1.5 text-xs font-bold uppercase tracking-wider sm:text-sm">
            <svg
              className="h-5 w-5 text-teal-400"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 2.2 5.9 3.3L12 10.8 6.1 7.5 12 4.2ZM5 9.2l6 3.4v6.9l-6-3.3V9.2Zm8 10.3v-6.9l6-3.4v7l-6 3.3Z" />
            </svg>
            Your next corporate business theme
          </span>

          {/* Heading */}

<h2 ref={headingRef} className="mt-3 max-w-3xl text-2xl sm:text-3xl md:text-[45px] font-semibold leading-[1.2] tracking-tight mx-auto">
  {renderWords("Life-time license, free updates and", 'a')}
  <br className="hidden sm:block" />

  <span ref={circleRef} className="hd-circle relative inline-flex items-center justify-center px-4 py-2 mx-1">
    <img
      src={title}
      alt="circle"
      className="absolute inset-0 h-full w-full object-contain"
    />
    <span className="relative z-10 font-semibold">6</span>
  </span>{' '}

  {renderWords("months of free support", 'c')}
</h2>


          {/* CTA */}
          <Button ref={btnRef}
            as="a"
            href="https://themeforest.net/"
            target="_blank"
            rel="noopener noreferrer"
            pill
            className="group mt-10 border-0 bg-lime-400 px-5 py-6 text-lg font-semibold text-neutral-900 hover:bg-lime-300 focus:ring-lime-300"
          >
            <span className="flex items-center gap-2">
              Buy now on <img src={btnlogo} alt="logo" className="h-5 transition-all duration-300 brightness-0" />
            </span>
          </Button>
      
        </div>

        {/* Bottom bar */}
        <div className="relative z-10 border-t border-white/10 px-6 py-8 text-center">
          <p className="text-base text-white/70">
            © All rights reserved by{" "}
            <a href="#" className="font-semibold text-white hover:underline">
              Theme Junction
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Demofooter;