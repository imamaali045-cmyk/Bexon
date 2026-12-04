import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { FiArrowUpRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import 'swiper/css';
import 'swiper/css/pagination';


import m1 from '../images/marquee-1.webp';
import m2 from '../images/marquee-2.webp'
import p1 from '../images/project-6.webp';
import p2 from '../images/project-7.webp';
import p3 from '../images/project-8.webp';
import p4 from '../images/project-9.webp';

import a1 from '../images/client-1.webp';
import a2 from '../images/client-2.webp';
import a3 from '../images/client-3.webp';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { title: 'Interactive Learning Platform', tag: 'Business', img: p1 },
  { title: 'Environmental Impact Dashboard', tag: 'Business', img: p2 },
  { title: 'Event Management Platform', tag: 'Business', img: p3 },
  { title: 'Rebranding Strategy for a Growing', tag: 'Business', img: p4 },
];

const testimonials = [
  {
    name: 'Ralph Edwards',
    role: 'Co. Founder',
    img: a1,
    text: "The results we've seen after partnering with Bexon are beyond our expectations. They not only understood our vision but also brought new ideas to the table that have taken our business to the next level. Their expertise and commitment to success make them a trusted.",
  },
  {
    name: 'Guy Hawkins',
    role: 'Co. Founder',
    img: a2,
    text: "We've been working with Bexon for years, and they continue to deliver outstanding results. Their team is proactive, responsive, and always goes the extra mile to ensure our needs are met. They've become a key contributor to our growth and success that really help us.",
  },
  {
    name: 'Mevon Lane',
    role: 'Co. Founder',
    img: a3,
    text: "Working with Bexon has been a game-changer for our business. Their team's professionalism, attention to detail, and innovative solutions have helped us streamline operations and achieve our goals faster than we imagined. We truly feel like a valued partner.",
  },
];


const stripItems = [
  { word: 'Enterprise', img: m1 },
  { word: 'Leadership', img: m2 },
  { word: 'Growth', img: m1 },
  { word: 'Leadership', img: m2 },
];

const TextStrip = () => {
  const stripRef = useRef(null);

  // green strip: /////
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(stripRef.current, {
          y: 90,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: stripRef.current, start: 'top 92%', once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: stripRef }
  );

  useGSAP(
    () => {
      gsap.to('.text-marquee-track', {
        xPercent: -50,
        duration: 30,
        ease: 'none',
        repeat: -1,
      });
    },
    { scope: stripRef }
  );

  return (
    <section className="bg-[#e9efed] px-4 pb-16 sm:px-8">
      <div
        ref={stripRef}
        className="mx-auto max-w-[1400px] overflow-hidden rounded-2xl bg-[#197876] py-8 text-white md:py-10"
      >
        <div className="text-marquee-track flex w-max items-center will-change-transform">
          {[...stripItems, ...stripItems].map((it, i) => (
            <div key={i} className="flex shrink-0 items-center">
              <span className="px-6 text-[5.5rem] font-medium leading-none tracking-tight text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.95)] md:px-8 md:text-[9rem]">
                {it.word}
              </span>
              <img
                src={it.img}
                alt=""
                className="h-20 w-44 shrink-0 rounded-md object-cover md:h-27 md:w-68"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// pagination/naam 3 
const feedbackSlides = [...testimonials, ...testimonials];

const Feedback = () => {
  const mainRef = useRef(null);
  const thumbsRef = useRef(null);
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const n = testimonials.length;
  const current = testimonials[active];

  // feedback section: pill fade-in, box fade-up, 
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        });
        tl.from('.fb-box', { y: 90, opacity: 0, duration: 1.1, clearProps: 'transform,opacity' }, 0)
          .from('.fb-pill', { opacity: 0, duration: 0.9, clearProps: 'opacity' }, 0.15)
          .from('.fb-thumbs', { y: 30, opacity: 0, duration: 0.9, clearProps: 'transform,opacity' }, 0.4)
          .from('.fb-swiper', { y: 50, opacity: 0, duration: 1, clearProps: 'transform,opacity' }, 0.55)
          .from('.fb-prev, .fb-next', { opacity: 0, duration: 0.8, clearProps: 'opacity' }, 0.8)
          .from('.fb-pager', { y: 20, opacity: 0, duration: 0.8, clearProps: 'transform,opacity' }, 0.95);
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-[#e9efed] px-4 pb-24 pt-10 sm:px-8">
      <style>{`
        .fb-thumbs { width: 300px; max-width: 100%; padding: 6px 0; }
        .fb-thumbs .swiper-slide { width: 80px; cursor: pointer; }
        .fb-thumbs .swiper-slide img {
          filter: grayscale(1);
          opacity: 0.75;
          transform: scale(0.88);
          transition: all 0.6s ease;
        }
        .fb-thumbs .swiper-slide-active img {
          filter: none;
          opacity: 1;
          transform: scale(1);
          box-shadow: 0 0 0 2px #2f9a92;
        }
        .fb-thumbs .swiper-wrapper,
        .fb-swiper .swiper-wrapper {
          transition-timing-function: cubic-bezier(0.65, 0, 0.35, 1) !important;
        }
        @keyframes fbFade {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: none; }
        }
        .fb-name { animation: fbFade 0.6s ease both; }
      `}</style>

      <div className="relative mx-auto max-w-[1400px]">
        {/* heading pill  */}
        <div className="fb-pill absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[#0c1e21]/10 bg-[#e9efed] px-3 py-1 text-lg font-bold text-[#0c1e21] sm:text-1xl   font-[sans-serif]">
          Our Clients Love <span className="text-[#2f9a92]">Feedback</span>
        </div>

        <div className="fb-box relative overflow-hidden rounded-3xl bg-[#d7e5e1] px-5 pb-14 pt-16 sm:px-10">
          {/* decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-[55%] w-[35%] bg-[repeating-linear-gradient(135deg,rgba(12,30,33,0.07)_0,rgba(12,30,33,0.07)_1px,transparent_1px,transparent_10px)] [mask-image:linear-gradient(135deg,black,transparent_70%)]"
          />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 right-8 h-72 w-72 rounded-full bg-[#2f9a92]/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-6 right-44 h-32 w-32 rounded-full bg-[#2f9a92]/10" />

          <div className="relative">
            {/* avatars slider */}
            <Swiper
              loop
              centeredSlides
              slidesPerView="auto"
              spaceBetween={16}
              speed={1200}
              allowTouchMove={false}
              onSwiper={(s) => (thumbsRef.current = s)}
              className="fb-thumbs mx-auto"
            >
              {feedbackSlides.map((t, i) => (
                <SwiperSlide key={i} onClick={() => mainRef.current?.slideToLoop(i)}>
                  <img src={t.img} alt={t.name} className="h-20 w-20 rounded-full object-cover" />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* name + role */}
            <div key={active} className="fb-name mt-4 text-center">
              <h4 className="text-2xl font-medium tracking-tight text-[#0c1e21]">{current.name}</h4>
              <p className="mt-1 text-base text-[#0c1e21]/60">{current.role}</p>
            </div>

            {/* arrows */}
            <button
              type="button"
              aria-label="Previous testimonial"
              className="fb-prev absolute left-2 top-[62%] z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#0c1e21]/10 bg-white/40 text-[#0c1e21] transition-colors duration-300 hover:border-[#2f9a92] hover:bg-[#2f9a92] hover:text-white lg:flex"
            >
              <FiChevronLeft className="text-xl" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              className="fb-next absolute right-2 top-[62%] z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#0c1e21]/10 bg-white/40 text-[#0c1e21] transition-colors duration-300 hover:border-[#2f9a92] hover:bg-[#2f9a92] hover:text-white lg:flex"
            >
              <FiChevronRight className="text-xl" />
            </button>

            {/* testimonial cards slider */}
            <Swiper
              modules={[Navigation]}
              loop
              grabCursor
              speed={1200}
              slidesPerView={1}
              navigation={{ prevEl: '.fb-prev', nextEl: '.fb-next' }}
              onSwiper={(s) => (mainRef.current = s)}
              onSlideChange={(s) => {
                setActive(s.realIndex % n);
                thumbsRef.current?.slideToLoop(s.realIndex);
              }}
              className="fb-swiper mt-6 pt-3"
            >
              {feedbackSlides.map((t, i) => (
                <SwiperSlide key={i}>
    <div className="relative mx-auto mt-5 max-w-[890px] rounded-lg bg-[#fbfdfc] px-6 py-10 text-center sm:px-12">
  <span
    aria-hidden="true"
    className="pointer-events-none absolute top-0 left-1/2 h-5 w-9 -translate-x-1/2 -translate-y-full bg-[#fbfdfc]"
    style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
  />
  <p className="text-lg leading-snug text-[#3f5a5c] sm:text-3xl">{t.text}</p>
</div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* pagination bars */}
            <div className="fb-pager mt-10 flex items-center justify-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  aria-label={`Show ${t.name}`}
                  onClick={() => mainRef.current?.slideToLoop(i)}
                  className={`h-1.5 rounded-full bg-[#2f9a92] transition-all duration-500 ${
                    active === i ? 'w-10 opacity-100' : 'w-2 opacity-30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Hometestimonals = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        });
        tl.from('.proj-box', { y: 90, opacity: 0, duration: 1.1, clearProps: 'transform,opacity' }, 0)
          .from('.proj-head > *', { y: 40, opacity: 0, duration: 0.9, stagger: 0.15, clearProps: 'transform,opacity' }, 0.3)
          .from('.proj-arrows button', { scale: 0.6, opacity: 0, duration: 0.7, stagger: 0.1, clearProps: 'transform,opacity' }, 0.5)
          .from('.proj-card', { y: 70, opacity: 0, duration: 1, stagger: { amount: 0.5 }, clearProps: 'transform,opacity' }, 0.6)
          .from('.proj-pagination', { opacity: 0, duration: 0.8, clearProps: 'opacity' }, 1.2);
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <>
    <section ref={sectionRef} className="bg-[#e9efed] px-4 pb-20 sm:px-8">

      <style>{`
        /* slider ki chaal: smooth start aur smooth end */
        .proj-swiper .swiper-wrapper {
          transition-timing-function: cubic-bezier(0.65, 0, 0.35, 1) !important;
        }

        /* pagination dots: teal */
        .proj-pagination .swiper-pagination-bullet {
          width: 6px;
          height: 6px;
          margin: 0 4px !important;
          border-radius: 9999px;
          background: #2f9a92 !important;
          opacity: 0.3 !important;
          transition: width 0.5s ease, opacity 0.5s ease;
        }
        .proj-pagination .swiper-pagination-bullet-active {
          width: 40px;
          opacity: 1 !important;
        }
      `}</style>
      <div className="proj-box relative mx-auto max-w-[1400px] overflow-hidden rounded-3xl bg-[#0c1e21] px-5 pb-24 pt-16 sm:px-7 lg:pt-20">
        {/* diagonal lines: top-left & bottom-right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[45%] w-[40%] bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.06)_0,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_12px)] [mask-image:linear-gradient(135deg,black,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-[45%] w-[40%] bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.06)_0,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_12px)] [mask-image:linear-gradient(315deg,black,transparent_70%)]"
        />
        {/* teal glow at the bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 h-72 w-[75%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_bottom,rgba(47,154,146,0.55),transparent_70%)]"
        />

        <div className="relative">
          {/* heading + arrows */}
          <div className="mb-12 flex items-end justify-between gap-6">
            <div className="proj-head">
              <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-[#2f9a92]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M12 1.5 21 6.7v10.6L12 22.5 3 17.3V6.7L12 1.5Zm0 2.3L6.2 7.1 12 10.4l5.8-3.3L12 3.8Zm-7 4.9v7.5l6 3.5v-7.5L5 8.7Zm14 0-6 3.5v7.5l6-3.5V8.7Z" />
                </svg>
                Proud projects
              </div>
              <h2 className="mt-4 text-4xl font-medium leading-[1.15] tracking-tight text-white sm:text-5xl">
                Breaking Boundaries,
                <br />
                Building Dreams.
              </h2>
            </div>

            <div className="proj-arrows flex shrink-0 gap-3">
              <button
                type="button"
                aria-label="Previous"
                className="proj-prev flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-[#2f9a92] hover:bg-[#2f9a92] sm:h-14 sm:w-14"
              >
                <FiChevronLeft className="text-xl" />
              </button>
              <button
                type="button"
                aria-label="Next"
                className="proj-next flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-[#2f9a92] hover:bg-[#2f9a92] sm:h-14 sm:w-14"
              >
                <FiChevronRight className="text-xl" />
              </button>
            </div>
          </div>

          {/* slider */}
          <Swiper
            modules={[Navigation, Pagination]}
            loop
            grabCursor
            speed={1200}
            className="proj-swiper"
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            navigation={{ prevEl: '.proj-prev', nextEl: '.proj-next' }}
            pagination={{ el: '.proj-pagination', clickable: true }}
          >
            {projects.map((p) => (
              <SwiperSlide key={p.title}>
                <div className="proj-card group relative overflow-hidden rounded-xl bg-[#172c2e]">
                  <div className="overflow-hidden">
                    <img
                      src={p.img}
                      alt={p.title}
                      className="h-[300px] w-full object-cover transition-transform duration-300 group-hover:scale-105 sm:h-[340px]"
                    />
                  </div>

                  <div className="relative px-7 pb-8 pt-6">
                    <span className="inline-block rounded-md bg-white/10 px-3 py-1 text-sm text-white/70">
                      {p.tag}
                    </span>
                    <h3 className="mt-5 max-w-[260px] text-2xl font-bold leading-snug tracking-tight text-white">
                      {p.title}
                    </h3>

                    <FiArrowUpRight className="absolute bottom-8 right-7 text-4xl text-white opacity-0 transition-all duration-200 group-hover:-translate-y-1 group-hover:opacity-100" />
                    
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* pagination */}
          <div className="proj-pagination mt-12 flex items-center justify-center" />
        </div>
      </div>
    </section>

    <Feedback />
    <TextStrip />
    </>
  );
};

export default Hometestimonals;