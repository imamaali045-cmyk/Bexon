import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowUpRight, FiPlus, FiMinus, FiPhoneCall } from 'react-icons/fi';
import { FaFacebookF, FaInstagram, FaXTwitter, FaLinkedinIn } from 'react-icons/fa6';

import t1 from '../images/team-1-big.webp';
import t2 from '../images/team-2-big.webp';
import t3 from '../images/team-3-big.webp';
import t4 from '../images/team-4-big.webp';

// Blog images /////
import b1 from '../images/blog-6.webp';
import b2 from '../images/blog-7.webp';
import b3 from '../images/blog-8.webp';

import faqImg from '../images/faq.webp';

gsap.registerPlugin(ScrollTrigger);

const members = [
  { name: 'Eade Marren', role: 'Chief Executive', img: t1 },
  { name: 'Savannah Ngueen', role: 'Operations Head', img: t2 },
  { name: 'Kristin Watson', role: 'Marketing Lead', img: t3 },
  { name: 'Darlene Robertson', role: 'Business Director', img: t4 },
];

const socials = [
  { label: 'Facebook', Icon: FaFacebookF, href: '#' },
  { label: 'Instagram', Icon: FaInstagram, href: '#' },
  { label: 'X', Icon: FaXTwitter, href: '#' },
  { label: 'LinkedIn', Icon: FaLinkedinIn, href: '#' },
];

const posts = [
  { title: 'Harnessing Digital Transform a Roadmap Businesses.', tag: 'Business', author: 'Ellinien Loma', day: '28', month: 'FEB', img: b1 },
  { title: 'Harnessing Digital Transform a Roadmap Businesses.', tag: 'Business', author: 'Ellinien Loma', day: '28', month: 'FEB', img: b2 },
  { title: 'Mastering Change Management Lessons for Businesses.', tag: 'Business', author: 'Ellinien Loma', day: '28', month: 'FEB', img: b3 },
];

const hatch =
  'bg-[repeating-linear-gradient(135deg,rgba(12,30,33,0.07)_0,rgba(12,30,33,0.07)_1px,transparent_1px,transparent_10px)]';

const Homeblog = () => {
  const sectionRef = useRef(null);

  // blog section: /////
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        });
        tl.from('.blog-box', { y: 90, opacity: 0, duration: 1.1, clearProps: 'transform,opacity' }, 0)
          .from('.blog-head > *', { y: 40, opacity: 0, duration: 0.9, stagger: 0.15, clearProps: 'transform,opacity' }, 0.3)
          .from('.blog-card', { y: 70, opacity: 0, duration: 1, stagger: 0.18, clearProps: 'transform,opacity' }, 0.55);
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-[#e9efed] px-4 pb-24 sm:px-8">
      <div className="blog-box relative mx-auto max-w-[1400px] overflow-hidden rounded-3xl bg-[#d7e5e1] px-5 py-16 sm:px-10 lg:py-20">
        {/* diagonal lines decoration: left & right */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-0 h-full w-[18%] ${hatch} [mask-image:linear-gradient(to_right,black,transparent)]`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute right-0 top-0 h-full w-[18%] ${hatch} [mask-image:linear-gradient(to_left,black,transparent)]`}
        />

        <div className="relative">
          {/* heading */}
          <div className="blog-head text-center">
            <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-[#2f9a92]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M12 1.5 21 6.7v10.6L12 22.5 3 17.3V6.7L12 1.5Zm0 2.3L6.2 7.1 12 10.4l5.8-3.3L12 3.8Zm-7 4.9v7.5l6 3.5v-7.5L5 8.7Zm14 0-6 3.5v7.5l6-3.5V8.7Z" />
              </svg>
              Read blogs
            </div>
            <h2 className="mt-4 text-4xl font-medium leading-[1.15] tracking-tight text-[#0c1e21] sm:text-5xl lg:text-6xl">
              Strategies and Insights.
            </h2>
          </div>

          {/* cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <a
                key={i}
                href="/blog-details"
                className="blog-card group relative block h-[28rem] overflow-hidden rounded-xl bg-[#0c1e21] sm:h-[32rem]"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
                {/* dark teal overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1e21]/95 via-[#123a3a]/55 to-[#0c1e21]/35" />

                {/* date badge */}
                <div className="absolute left-5 top-5 flex h-[4.5rem] w-16 flex-col items-center justify-center rounded-md bg-white/20 text-white backdrop-blur-sm">
                  <span className="text-3xl font-medium leading-none">{p.day}</span>
                  <span className="mt-1 text-sm font-semibold uppercase">{p.month}</span>
                </div>

                {/* content (bottom se anchored, */}
                <div className="absolute inset-x-0 bottom-0 px-7 pb-8 text-white">
                  <div className="flex items-center gap-2 text-base">
                    <span className="rounded bg-white/20 px-3 py-0.5 text-sm text-white/90">{p.tag}</span>
                    <span className="text-white/80">
                      By <span className="font-medium text-white">{p.author}</span>
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-medium leading-snug tracking-tight sm:text-[1.7rem]">
                    {p.title}
                  </h3>

                  <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100">
                    <div className="overflow-hidden">
                      <span className="flex items-center gap-3 pt-5 text-lg font-semibold">
                        Read More
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2f9a92] text-lg">
                          <FiArrowUpRight />
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const faqs = [
  'What services does Bexon offer to clients?',
  'How do I get started with Corporate Business?',
  'How do you ensure the success of a project?',
  'How long will it take to complete my project?',
  'Can I track the progress of my project?',
];

const faqAnswer =
  "Getting started is easy! Simply reach out to us through our contact form or give us a call, and we'll schedule a consultation to discuss your project and how we can best assist you. Our team keeps you informed throughout the process, ensuring quality control and timely delivery.";

const Homefaq = () => {
  
  const [open, setOpen] = useState(0);
  const sectionRef = useRef(null);

  // faq: photo fade-up, 
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        });
        tl.from('.faq-left', { y: 70, opacity: 0, duration: 1.1, clearProps: 'transform,opacity' }, 0)
          .from('.faq-item', { y: 40, opacity: 0, duration: 0.8, stagger: 0.12, clearProps: 'transform,opacity' }, 0.25)
          .from('.faq-call', { y: 70, opacity: 0, duration: 0.9, clearProps: 'transform,opacity' }, 0.7);
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-[#e9efed] px-4 pb-24 sm:px-8">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 lg:grid-cols-[0.92fr_1fr] lg:gap-14">
               {/* left: photo + title + call card */}
        <div className="faq-left relative min-h-[32rem] overflow-hidden rounded-tr-2xl rounded-bl-2xl   rounded-tl-2xl bg-[#a9b8b5] sm:min-h-[40rem] lg:min-h-[44rem]">
          <img
            src={faqImg}
            alt="Need help"
            className="absolute inset-0 h-full w-full object-cover object-[75%_top]"
          />

          <h2 className="relative z-10 max-w-[34rem] px-6 pt-8 text-4xl font-medium leading-[1.15] tracking-tight text-white sm:px-10 sm:pt-12 sm:text-6xl">
            Need Help? Start Here...
          </h2>

          {/* call card: notch sirf top-left se round */}
          <div className="faq-call absolute bottom-0 right-0 z-10 rounded-tl-2xl bg-[#e9efed] pl-5 pt-5">
              <span
    aria-hidden="true"
    className="pointer-events-none absolute -top-4 right-0 h-4 w-4 bg-[radial-gradient(circle_at_0_0,transparent_1rem,#e9efed_1rem)]"
  />
  <span
    aria-hidden="true"
    className="pointer-events-none absolute -left-4 bottom-0 h-4 w-4 bg-[radial-gradient(circle_at_0_0,transparent_1rem,#e9efed_1rem)]"
  />
            <div className="w-60 rounded-2xl bg-[#1f8c88] p-6 text-white sm:w-60 sm:h-60 sm:p-8">
              <p className="text-3xl font-semibold leading-tight tracking-tight sm:text-2xl">
                Get Started
                <br />
                Free Call?
              </p>
              <span className="mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#0c1e21] text-xl sm:h-[2.9rem] sm:w-[2.9rem] sm:text-2xl">
                <FiPhoneCall />
              </span>
              <a
                href="tel:18884521505"
                className="mt-5 block text-xl font-semibold underline underline-offset-4 sm:text-md"
              >
                1-888-452-1505
              </a>
            </div>
          </div>
        </div>      
        
          {/* right: accordion */}
        <div className="flex flex-col gap-4">
          {faqs.map((q, i) => {
            const isOpen = open === i;
            return (
              <div
                key={q}
                className={`faq-item rounded-lg px-6 transition-colors duration-300 sm:px-10 ${
                  isOpen ? 'bg-[#2f9a92] text-white' : 'bg-[#fbfdfc] text-[#0c1e21]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 py-7 text-left sm:py-8"
                >
                  <span className="text-lg font-semibold tracking-tight sm:text-lg">{q}</span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] text-xl transition-colors duration-300 sm:h-8 sm:w-8 ${
                      isOpen ? 'border-white text-white' : 'border-[#2f9a92] text-[#2f9a92]'
                    }`}
                  >
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-white/25 pb-8 pt-6">
                      <p className="text-base leading-relaxed text-white/90 sm:text-lg">{faqAnswer}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Hometeam = () => {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(0);
  const sectionRef = useRef(null);

  // team: heading + button, 
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        });
        tl.from('.team-head > *', { y: 40, opacity: 0, duration: 0.9, stagger: 0.15, clearProps: 'transform,opacity' }, 0)
          .from('.team-btn', { y: 30, opacity: 0, duration: 0.9, clearProps: 'transform,opacity' }, 0.3)
          .from('.team-photo', { y: 60, opacity: 0, duration: 1.1, clearProps: 'transform,opacity' }, 0.35)
          .from('.team-card', { y: 50, opacity: 0, duration: 0.9, stagger: 0.15, clearProps: 'transform,opacity' }, 0.5);
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );


  const select = (i) => {
    if (i === active) return;
    setPrev(active);
    setActive(i);
  };

  return (
    <>
    <section ref={sectionRef} className="bg-[#e9efed] px-4 pb-24 pt-10 sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        {/* heading + button */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="team-head">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-[#2f9a92]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M12 1.5 21 6.7v10.6L12 22.5 3 17.3V6.7L12 1.5Zm0 2.3L6.2 7.1 12 10.4l5.8-3.3L12 3.8Zm-7 4.9v7.5l6 3.5v-7.5L5 8.7Zm14 0-6 3.5v7.5l6-3.5V8.7Z" />
              </svg>
              Meet our team
            </div>
            <h2 className="mt-4 text-4xl font-medium leading-[1.15] tracking-tight text-[#0c1e21] sm:text-5xl lg:text-6xl">
              People Behind Bexon.
            </h2>
          </div>

          <a
            href="#demos"
            className="team-btn group mt-8 mr-3 inline-flex items-center gap-3 rounded-full bg-[#1f8a88] py-2 pl-7 pr-2 font-bold text-white sm:mr-5"
          >
            <span className="relative block h-[1.5em] overflow-hidden leading-[1.5em]">
              <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                More Members
              </span>
              <span
                aria-hidden="true"
                className="absolute left-0 top-full block whitespace-nowrap transition-transform duration-300 ease-out group-hover:-translate-y-full"
              >
                More Members
              </span>
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0c1e21] ring-1 ring-white/30 ring-offset-2 ring-offset-[#1f8a88] transition-transform duration-300 ease-out group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform duration-300 ease-out group-hover:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* left: photo  */}
          <div className="team-photo group relative h-[26rem] overflow-hidden rounded-lg bg-[#a9b8b5] sm:h-[34rem] lg:h-auto lg:min-h-[34rem]">
            {members.map((m, i) => (
              <img
                key={m.name}
                src={m.img}
                alt={m.name}
                className={`absolute inset-0 h-full w-full object-cover object-top [transition:opacity_300ms_ease-out,transform_900ms_ease-out] group-hover:scale-105 ${
                  active === i ? 'z-20 opacity-100' : prev === i ? 'z-10 opacity-100' : 'z-0 opacity-0'
                }`}
              />
            ))}
          </div>

          {/* right: members list */}
          <div className="flex flex-col gap-4">
            {members.map((m, i) => {
              const isActive = active === i;
              return (
                <div
                  key={m.name}
                  onMouseEnter={() => select(i)}
                  onFocus={() => select(i)}
                  onClick={() => select(i)}
                  className="team-card rounded-lg bg-[#fbfdfc] px-7 py-7 sm:px-8 sm:py-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3
                        className={`text-3xl font-medium tracking-tight transition-colors duration-300 sm:text-[2rem] ${
                          isActive ? 'text-[#2f9a92]' : 'text-[#0c1e21]'
                        }`}
                      >
                        <a href="/team-details">{m.name}</a>
                      </h3>
                      <p className="mt-2 text-base text-[#0c1e21]/60">{m.role}</p>
                    </div>

                    <FiArrowUpRight
                      className={`shrink-0 text-5xl text-[#2f9a92] transition-opacity duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </div>

                  {/* social icons */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="flex items-center gap-2 pt-16">
                        {socials.map(({ label, Icon, href }) => (
                          <a
                            key={label}
                            href={href}
                            aria-label={label}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0c1e21]/45 text-xs text-white transition-colors duration-300 hover:bg-[#2f9a92]"
                          >
                            <Icon />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>

    <Homeblog />
    <Homefaq />
    </>
  );
};

export default Hometeam;