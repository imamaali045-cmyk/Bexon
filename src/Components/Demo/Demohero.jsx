// ====== IMAGES KE PATH ======
import heroBg from '../../images/bg-common-2.webp';
import sideLeft from '../../images/hero-domo-1.webp';
import sideRight from '../../images/hero-domo-2.webp';
import icon1 from '../../images/service-icon1.svg';
import icon2 from '../../images/service-icon2.svg';
import icon3 from '../../images/service-icon3.svg';
import icon4 from '../../images/service-icon4.svg';
import cube from '../../images/marquee-cube.svg';
import badge from '../../images/badge-icon.svg';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {  useRef, useState , useEffect } from 'react';
import { FaArrowUp } from "react-icons/fa6";
import { createPortal } from 'react-dom'


// ============================

const features = [
  { icon: icon1, text: 'Fast load performance' },
  { icon: icon2, text: 'Fresh & clean design' },
  { icon: icon3, text: 'Quick & friendly support' },
  { icon: icon4, text: 'RTL Language Support' },
];


const Demohero = () => {


// ////// gsap text animations ////////////


let textRef = useRef(null);
let imgRef = useRef(null);
let leftimgRef = useRef(null);
let badgeRef = useRef(null);
let iconsRef = useRef(null);
let btnsRef = useRef(null);

useGSAP(() => {
  // 1. Text Animation
  gsap.from(textRef.current.children, {
    stagger: 0.05,
    duration: 0.1,
    delay: 1,
    ease: "power3.out",
    opacity: 0
  });

  // 2. Left Image Animation
  gsap.from(imgRef.current, {
    x: -120,
    duration: 1.2,
    delay: 1,
    ease: "power3.out",
    opacity: 0
  });

  // 3. Right Image Animation
  gsap.from(leftimgRef.current, {
    y: 120,
    duration: 1.2,
    delay: 1,
    ease: "power3.out",
    opacity: 0
  });

  // 4. Badge Animation
  gsap.from(badgeRef.current, {
    y: -20,
    duration: 1,
    delay: 1,
    ease: "power3.out",
    opacity: 0
  });

  // 5. Icons/Features Animation
  gsap.from(iconsRef.current, {
    y: 40,
    duration: 1.2,
    delay: 2,
    ease: "power3.out",
    opacity: 0
  });

  // 6. Button Animation 
  gsap.from(btnsRef.current, {
    y: 20,
    duration: 1,
    delay: 1.2,
    ease: "power3.out",
    opacity: 0
  });
}, []);


 const flipIcon = (e) => {
    const icon = e.currentTarget.querySelector('[data-icon]');
    if (!icon) return;
    gsap.fromTo(
      icon,
      { rotationY: 0 },
      {
        rotationY: 360,
        transformPerspective: 600,
        duration: 0.7,
        ease: 'power2.inOut',
        overwrite: 'auto',
      }
    );
  };

const [count, setCount] = useState(0);
const [showCircle, setShowCircle] = useState(false);


useEffect(() => {
  const onScroll = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const percent = (window.scrollY / total) * 100;
    setCount(Math.min(100, Math.round(percent)));
    if (window.scrollY > 150) {
      setShowCircle(true);
    } else {
      setShowCircle(false);
    }
  };

  window.addEventListener('scroll', onScroll);
  return () => window.removeEventListener('scroll', onScroll);
}, []);




  return (
    <>
      {/* ===== HERO ===== */}
      <section className="bg-[#e9efed] p-4">
       
        <div
          id="hero"
          className="relative flex rounded-b-none min-h-[calc(100vh+13rem)] flex-col overflow-hidden rounded-2xl bg-[#0c1e21] bg-cover bg-center text-white"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          {/* Layer 1: dark parda */}
          <div className="absolute" />

          {/* Layer 2: side mockup images */}
    

<img src={sideLeft} alt=""    ref={imgRef} 
  className="pointer-events-none absolute bottom-0 left-0 z-0 hidden w-1/4 max-w-sm lg:block" />
<img src={sideRight} alt=""      ref={leftimgRef} 
  className="pointer-events-none absolute bottom-0 right-0 z-0 hidden w-1/4 max-w-sm lg:block" />
  <div className="pointer-events-none absolute bottom-0 left-[min(25%,24rem)] right-[min(25%,24rem)] z-10 hidden h-px bg-white/50 lg:block" />

       
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pt-16 pb-10 text-center">

            <span ref={badgeRef} className="inline-flex items-center gap-2 rounded-md  border border-dashed border-white/15  text-[16px] px-4 py-1 font-semibold uppercase tracking-widest font-[sans-serif]">
  <img src={badge} alt="" className="h-6 w-auto" />
  Recognized for Excellence
</span>

            <h1 
  ref={textRef} 
  className="mt-6 max-w-6xl text-4xl font-bold leading-tight sm:text-5xl md:text-7xl lg:text-7xl font-[sans-serif]"
>
  {"Prestige Corporate Business HTML Template".split("").map((word, index) => (
    <span key={index} style={{ display: 'inline-block mr-3' }}>
      {word}
    </span>
  ))}
</h1>

            <a
  ref={btnsRef}
  href="#demos"
  className="group mt-8 inline-flex items-center gap-3 rounded-full bg-teal-600 py-2 pl-7 pr-2 font-semibold text-white"
>
              <span className="relative block h-[1.5em] overflow-hidden leading-[1.5em]">
                <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                  Explore Demos
                </span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-full block whitespace-nowrap transition-transform duration-300 ease-out group-hover:-translate-y-full"
                >
                  Explore Demos
                </span>
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0c1e21] transition-transform duration-300 ease-out group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform duration-300 ease-out group-hover:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </div>

          {/* Layer 3b: features patti */}
<div ref={iconsRef}  className="relative z-20 mx-auto  mb-30 w-full border-y border-dashed border-white/15 lg:w-[63%]">
  <div className="grid grid-cols-2 divide-x divide-dashed divide-white/15 md:grid-cols-4">
    {features.map((item) => (
      <div
        key={item.text}
        onPointerEnter={flipIcon}
        className="flex items-center gap-3 px-6 py-5"
      >
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/10">
          <img data-icon src={item.icon} alt="" className="h-9 w-9" />
        </span>
        <span className="text-md font-medium leading-snug text-white">{item.text}</span>
      </div>
    ))}
  </div>
</div>
        </div>

<div className="custom-marquee">
  <div className="marquee-content">
    <span><img src={cube} /> Founders And Visions</span>
    <span><img  src={cube}  />  Growth And Impact</span>
    <span><img src={cube}/> Sucess And Impact</span>
    <span><img src={cube} /> Team And Values</span>
       <span><img  src={cube} /> Founders And Visions</span>
    <span><img  src={cube} />  Growth And Impact</span>
    <span><img  src={cube} /> Sucess And Impact</span>
    <span><img  src={cube} /> Team And Values</span>
    </div>
</div>
      </section>


 {createPortal(
           <div
  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
  style={{
    background: `conic-gradient(#0d9488 ${count}%, #e5e7eb ${count}%)`
  }}
  className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full p-[1px] shadow-md transition-all duration-500 ease-out ${
    showCircle 
      ? 'opacity-100 scale-100 translate-y-0' 
      : 'opacity-0 scale-50 translate-y-10 pointer-events-none'
  }`}
>
  <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
    {count >= 99 ? (
      <FaArrowUp className="h-4 w-4 font-bold text-[#0c1e21]" />
    ) : (
      <span className="text-sm font-semibold text-[#0c1e21]">{count}%</span>
    )}
  </div>
</div>,
        document.body
      )}

    </>

  );
};

export default Demohero;