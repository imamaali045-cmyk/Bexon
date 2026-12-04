import heroMan from './../images/hero-img-2.webp';
import videoThumb from './../images/title-img.webp';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef, useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa6';
import { FiArrowUpRight, FiArrowDown, FiPhoneCall, FiX } from 'react-icons/fi';
import { createPortal } from 'react-dom';

const brands = [
  <span key="i" className="flex items-center gap-1 text-2xl font-semibold tracking-tight">
    Influence
    <span className="rounded-full border-2 border-white px-2 text-lg leading-6">4You</span>
  </span>,
  <span key="t" className="text-4xl font-bold lowercase tracking-tighter">tse</span>,
  <span key="m" className="flex items-center gap-2 text-2xl font-semibold">
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl font-bold text-[#2f9a92]">m</span>
    monceau
  </span>,
  <span key="c" className="text-3xl font-semibold tracking-tight">coudac</span>,
  <span key="f" className="font-serif text-3xl font-semibold italic tracking-tight">
    flomodia<sup className="ml-0.5 align-top text-[10px] font-normal not-italic">TM</sup>
  </span>,
  <span key="w" className="text-3xl font-extrabold uppercase tracking-tight">Weglot</span>,
];

const VIDEO_ID = 'MLpWrANjFbI';
const VIDEO_EMBED = `https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`;

const Homehero = () => {
  const scope = useRef(null);
  const [count, setCount] = useState(0);
  const [showCircle, setShowCircle] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const modalRef = useRef(null);
  const marqueeRef = useRef(null);

  // Modal: Esc se band, body scroll lock, fade-in
  useEffect(() => {
    if (!videoOpen) return;
    const onKey = (e) => e.key === 'Escape' && setVideoOpen(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    if (modalRef.current) {
      gsap.fromTo(modalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
      gsap.fromTo(
        modalRef.current.querySelector('.video-box'),
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out' }
      );
    }
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [videoOpen]);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.3 });
      tl.from('.hero-eyebrow', { y: -20, opacity: 0, duration: 0.8 })
        .from('.hero-line > span', { yPercent: 110, duration: 0.9, stagger: 0.12 }, '-=0.4')
        .from('.hero-actions', { y: 24, opacity: 0, duration: 0.8 }, '-=0.5')
        .from('.hero-photo', { x: 80, opacity: 0, duration: 1.1 }, 0.4)
        .from('.hero-shape', { x: -60, opacity: 0, duration: 1 }, 0.7)
        .from('.hero-name', { y: 30, opacity: 0, duration: 0.8 }, 1)
        .from('.hero-growth', { y: 40, opacity: 0, duration: 0.9 }, 1.1);
    },
    { scope }
  );

  // Brands patti: infinite left scroll (kabhi nahi rukti)
  useGSAP(
    () => {
      gsap.to('.marquee-track', {
        xPercent: -50,
        duration: 26,
        ease: 'none',
        repeat: -1,
      });
    },
    { scope: marqueeRef }
  );

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const percent = total > 0 ? (window.scrollY / total) * 100 : 0;
      setCount(Math.min(100, Math.round(percent)));
      setShowCircle(window.scrollY > 150);
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <section ref={scope} className="bg-[#e9efed] p-4">
        <div
          id="hero"
          className="relative mx-auto flex min-h-[min(calc(100vh-7rem),66rem)] w-full max-w-[1888px] flex-col overflow-hidden rounded-2xl bg-[#DCE6E5] bg-cover bg-center text-[#0c1e21]"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-0 w-[40%] [background:repeating-linear-gradient(125deg,transparent_0_9px,rgba(12,30,33,0.045)_9px_10px)] [mask-image:linear-gradient(to_right,#000,transparent)]" />

          <div className="relative z-10 flex flex-1 flex-col justify-center px-5 pb-10 pt-32 sm:px-8 lg:pt-28">
            <div className="grid grid-cols-1 gap-10 lg:h-[clamp(40rem,calc(100vh-11rem),56rem)] lg:grid-cols-2 lg:gap-0">
              <div className="relative flex flex-col justify-center lg:pb-24">
                <div className="hero-eyebrow flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-[#1f8a88]">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d="M12 1.5 21 6.7v10.6L12 22.5 3 17.3V6.7L12 1.5Zm0 2.3L6.2 7.1 12 10.4l5.8-3.3L12 3.8Zm-7 4.9v7.5l6 3.5v-7.5L5 8.7Zm14 0-6 3.5v7.5l6-3.5V8.7Z" />
                  </svg>
                  Get to know us
                </div>

                <h1 className="mt-5 text-[2.9rem] font-medium leading-[1.08] tracking-tight sm:text-6xl xl:text-[4.9rem]">
                  <span className="hero-line block overflow-hidden"><span className="block">Driving</span></span>
                  <span className="hero-line block overflow-hidden"><span className="block">Excellence</span></span>
                  <span className="hero-line block overflow-hidden">
                    <span className="flex items-center gap-4">
                      Through
                      <button
                        type="button"
                        onClick={() => setVideoOpen(true)}
                        aria-label="Play video"
                        className="group relative hidden shrink-0 overflow-hidden rounded-md transition-transform duration-300 hover:scale-105 sm:block"
                      >
                        <img src={videoThumb} alt="" className="h-[4.3rem] w-[9.5rem] object-cover xl:h-[5.4rem] xl:w-[12rem]" />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors duration-300 group-hover:bg-black/40">
                          <svg viewBox="0 0 24 24" className="h-6 w-6 text-white xl:h-7 xl:w-7" fill="currentColor" aria-hidden="true">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </span>
                      </button>
                    </span>
                  </span>
                  <span className="hero-line block overflow-hidden"><span className="block">Evolution &amp;</span></span>
                  <span className="hero-line block overflow-hidden"><span className="block">Trust.</span></span>
                </h1>

                <div className="hero-actions mt-8 flex items-start gap-6">
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                    aria-label="Scroll down"
                    className="-mt-3 hidden shrink-0 flex-col items-center gap-3 lg:flex"
                  >
                    <span className="rotate-180 text-sm font-semibold [writing-mode:vertical-rl]">Scroll Down</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f8a88] text-lg text-white transition-transform duration-300 hover:translate-y-1">
                      <FiArrowDown />
                    </span>
                  </button>

                  <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                    <a
                      href="/about"
                      className="group inline-flex items-center gap-3 rounded-full bg-[#1f8a88] py-1.5 pl-6 pr-1.5 font-semibold text-white"
                    >
                      <span className="relative block h-[1.5em] overflow-hidden leading-[1.5em]">
                        <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">Learn More</span>
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-full block whitespace-nowrap transition-transform duration-300 ease-out group-hover:-translate-y-full"
                        >
                          Learn More
                        </span>
                      </span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0c1e21] transition-transform duration-300 ease-out group-hover:scale-110">
                        <FiArrowUpRight className="text-lg transition-transform duration-300 group-hover:rotate-45" />
                      </span>
                    </a>

                    <a
                      href="tel:18884521505"
                      className="inline-flex items-center gap-2 text-lg font-semibold underline underline-offset-4 transition-colors duration-300 hover:text-[#1f8a88]"
                    >
                      <FiPhoneCall className="text-xl" />
                      1-888-452-1505
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative h-[30rem] sm:h-[36rem] lg:h-auto">
                <div className="hero-shape absolute bottom-0 right-[68%] hidden h-72 w-44 rounded-tl-full bg-white lg:block xl:w-52" />

                <div className="hero-name absolute bottom-36 right-[68%] mr-14 hidden items-end gap-3 lg:flex">
                  <div className="flex flex-col items-center gap-3">
                    <span className="rotate-180 text-[1.65rem] font-semibold leading-none [writing-mode:vertical-rl]">
                      Eade Marren
                    </span>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#1f8a88]" />
                  </div>
                  <span className="mb-6 rotate-180 text-sm text-[#0c1e21]/70 [writing-mode:vertical-rl]">CEO &amp; Founder</span>
                </div>

                <div className="hero-photo absolute inset-y-0 right-0 w-full overflow-hidden rounded-2xl bg-[#0c1e21] lg:w-[68%]">
                  <img src={heroMan} alt="Eade Marren, CEO & Founder" className="h-full w-full object-cover object-top" />

                  <span className="pointer-events-none absolute -right-6 bottom-0 hidden rotate-180 whitespace-nowrap text-[9.5rem] font-medium leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.85)] [writing-mode:vertical-rl] sm:block">
                    / Bexon /
                  </span>

                  <div className="hero-growth absolute bottom-10 left-5 w-48 rounded-xl border border-white/20 bg-white/15 p-4 text-white backdrop-blur-md sm:w-56">
                    <p className="flex items-start gap-1 text-base font-medium leading-snug">
                      Business
                      <br />
                      Growth
                      <FiArrowUpRight className="mt-5 -ml-0.5 text-sm" />
                    </p>
                    <div className="mt-3 flex h-36 items-end justify-end gap-2">
                      <span className="h-[38%] w-7 rounded-sm bg-white/25" />
                      <span className="h-[28%] w-7 rounded-sm bg-white/35" />
                      <span className="h-[62%] w-7 rounded-sm bg-white/55" />
                      <span className="h-full w-7 rounded-sm bg-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          ref={marqueeRef}
          className="mx-auto mt-4 max-w-[1888px] overflow-hidden rounded-2xl bg-[#197876] px-4 py-6 text-white md:py-8"
        >
          <div className="overflow-hidden">
            <div className="marquee-track flex w-max will-change-transform">
              {[...brands, ...brands, ...brands, ...brands].map((b, i) => (
                <div key={i} className="shrink-0 pr-5 md:pr-8">
                  <div className="flex h-24 w-56 items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] px-6 opacity-90 md:h-32 md:w-80">
                    {b}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {videoOpen &&
        createPortal(
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            onClick={() => setVideoOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-10"
          >
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition-colors duration-300 hover:bg-white/25 sm:right-8 sm:top-8"
            >
              <FiX />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="video-box aspect-video w-full max-w-5xl overflow-hidden rounded-lg bg-black shadow-2xl"
            >
              <iframe
                src={VIDEO_EMBED}
                title="Video"
                className="h-full w-full"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          </div>,
          document.body
        )}

      {createPortal(
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ background: `conic-gradient(#0d9488 ${count}%, #e5e7eb ${count}%)` }}
          className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full p-[1px] shadow-md transition-all duration-500 ease-out ${
            showCircle ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-10 scale-50 opacity-0'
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

export default Homehero;