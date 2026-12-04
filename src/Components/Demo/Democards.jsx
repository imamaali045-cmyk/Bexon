import fg from '../../images/bg-common-2.webp';
import title from '../../images/title-badge.svg';
import home1 from '../../images/home-1.webp';
import home2 from '../../images/home-2.webp';
import home3 from '../../images/home-3.webp';
import home4 from '../../images/home-4.webp';
import home5 from '../../images/home-5.webp';
import home6 from '../../images/home-6.webp';
import home7 from '../../images/home-7.webp';
import home8 from '../../images/home-8.webp';
import home9 from '../../images/home-9.webp';
import home10 from '../../images/home-10.webp';
import home11 from '../../images/home-11.webp';
import home12 from '../../images/home-1-rtl.webp';
import avatar from '../../images/test-auother.svg';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { Link } from 'react-router-dom';
import {
  FiDroplet,
  FiGlobe,
  FiLifeBuoy,
  FiRefreshCw,
  FiSearch,
  FiSliders,
  FiType,
  FiZap,
} from 'react-icons/fi';

const Democards = () => {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  const badgeRef = useRef(null);
  const headingRef = useRef(null);
  const paraRef = useRef(null);
  const badge3Ref = useRef(null);
  const heading3Ref = useRef(null);
  const badge2Ref = useRef(null);
  const heading2Ref = useRef(null);
  const para2Ref = useRef(null);
  const cardsRef = useRef([]);
  const cards2Ref = useRef([]);
  const cards3Ref = useRef([]);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: headingRef.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    tl.from(badgeRef.current, {
      x: 30,
      opacity: 0,
      duration: 0.6,
      ease: 'power1.out',
    })
      .from(
        headingRef.current.children,
        {
          opacity: 0,
          duration: 0.6,
          stagger: 0.025,
          ease: 'power1.out',
        },
        '<0.1'
      )
      .from(
        paraRef.current,
        {
          opacity: 0,
          y: 14,
          duration: 0.6,
          ease: 'power2.out',
        },
        '<0.3'
      );
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heading2Ref.current,
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
    });

    tl.from(badge2Ref.current, {
      x: 30,
      opacity: 0,
      duration: 0.6,
      ease: 'power1.out',
    })
      .from(
        heading2Ref.current.children,
        {
          opacity: 0,
          duration: 0.6,
          stagger: 0.025,
          ease: 'power1.out',
        },
        '<0.1'
      )
      .from(
        para2Ref.current,
        {
          opacity: 0,
          y: 14,
          duration: 0.6,
          ease: 'power2.out',
        },
        '<0.3'
      );
  }, []);

  useGSAP(() => {
    const cards = cardsRef.current.filter(Boolean);
    gsap.set(cards, { y: 70, opacity: 0 });

    ScrollTrigger.batch(cards, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          overwrite: true,
        }),
    });
  }, []);

  useGSAP(() => {
    const cards = cards2Ref.current.filter(Boolean);
    gsap.set(cards, { y: 40, opacity: 0 });

    ScrollTrigger.batch(cards, {
      start: 'top 100%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          overwrite: true,
        }),
    });
  }, []);

  useGSAP(() => {
    const cards = cards3Ref.current.filter(Boolean);
    gsap.set(cards, { y: 40, opacity: 0 });

    ScrollTrigger.batch(cards, {
      start: 'top 100%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          overwrite: true,
        }),
    });
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heading3Ref.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    tl.from(badge3Ref.current, {
      x: 30,
      opacity: 0,
      duration: 0.6,
      ease: 'power1.out',
    })
      .from(
        heading3Ref.current.children,
        {
          opacity: 0,
          duration: 0.6,
          stagger: 0.025,
          ease: 'power1.out',
        },
        '<0.1'
      );
  }, []);

  const patternStyle = (side) => ({
    backgroundImage:
      'repeating-linear-gradient(115deg, rgba(12,30,33,0.12) 0, rgba(12,30,33,0.12) 1px, transparent 1px, transparent 9px)',
    WebkitMaskImage: `linear-gradient(to ${side}, #000 0%, transparent 100%)`,
    maskImage: `linear-gradient(to ${side}, #000 0%, transparent 100%)`,
  });

  const reviews = [
    {
      name: 'Marvin McKinney',
      role: 'Customer',
      before: 'Taylor is a ',
      highlight: 'professional designer',
      after: ' really helps my business by providing value to my business . Taylor is a professional Designer he helps',
    },
    {
      name: 'Flawlessmedianl',
      role: 'Customer',
      before: 'Their willingness to reach out and resolve the issues I had originally was exceptional ',
      highlight: 'really helps my business',
      after: ' by providing value to my business ',
    },
    {
      name: 'Developeromar01',
      role: 'Customer',
      before:
        "I recently bought the theme, and it's The design and resolve the issues I had originally functionality design is top-notch. ",
      highlight: 'Highly recommend.',
      after: ' ',
    },
    {
      name: 'Kniiakweiaddo1',
      role: 'Customer',
      before: '',
      highlight: 'Very good support',
      after: '. They help me the settings. Taylor is a professional Designer Overall a very good template and quality support.',
    },
    {
      name: 'Kingprime',
      role: 'Customer',
      before: '',
      highlight: 'Awesome customer',
      after: ' highly recommended Designer really helps providing value to my business. Taylor a professional Designer he really helps',
    },
    {
      name: 'Aartirawat7',
      role: 'Customer',
      before: '',
      highlight: 'Great quality',
      after: ', even better support team. Highly illingness to reach out and resolve the support issues I had originally was recommend!',
    },
  ];

  const cards = [
    { icon: FiLifeBuoy, title: 'Friendly support', text: 'Our goal is customer satisfaction. For any query, contact Theme Junction' },
    { icon: FiRefreshCw, title: 'Lifetime updates', text: 'You will get lifetime updates to the theme. Updates may include various.' },
    { icon: FiDroplet, title: 'Colors board', text: 'Feel free to rearrange entire color palette, whether static or gradient colors.' },
    { icon: FiSliders, title: 'Template customize', text: 'Our template provides the flexibility to customize various elements with ease.' },
    { icon: FiSearch, title: 'SEO friendly', text: 'Get more visitors making your website content fully visible to search engines.' },
    { icon: FiType, title: 'Font management', text: 'You customize the font style with Google Webfont, Typekit, Dafont, Myfont.' },
    { icon: FiGlobe, title: 'Browsers support', text: 'Template support major browsers and will behave identically on Google Chrome.' },
    { icon: FiZap, title: 'Fast performance', text: 'Theme Junction is using the best coding practices and top quality code ensure.' },
  ];

  const cardsData = [
    { id: 1, title: 'Homepage - 01', img: home1 },
    { id: 2, title: 'Homepage - 02', img: home2 },
    { id: 3, title: 'Homepage - 03', img: home3 },
    { id: 4, title: 'Homepage - 04', img: home4 },
    { id: 5, title: 'Homepage - 05', img: home5 },
    { id: 6, title: 'Homepage - 06', img: home6 },
    { id: 7, title: 'Homepage - 07', img: home7 },
    { id: 8, title: 'Homepage - 08', img: home8 },
    { id: 9, title: 'Homepage - 09', img: home9 },
    { id: 10, title: 'Homepage - 10', img: home10 },
    { id: 11, title: 'Homepage - 11', img: home11 },
    { id: 12, title: 'Homepage - 12', img: home12 },
  ];

  return (
    <>
      <div className="w-full bg-[#f8f9fa] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center mb-18">
          <div
            ref={badgeRef}
            className="inline-flex font-bold items-center gap-2 px-4 py-1.5 mb-3 rounded-md border border-dashed border-teal-600/40 text-2xl md:text-sm tracking-wider uppercase font-[sans-serif]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="#1e8a8a"
              stroke="#1e8a8a"
              strokeWidth="0.6"
              strokeLinejoin="round"
            >
              <path d="M12 2.5L20.5 7.25L12 12L3.5 7.25Z" transform="translate(12 7.25) scale(0.9) translate(-12 -7.25)" />
              <path d="M3.5 7.25L12 12V21.5L3.5 16.75Z" transform="translate(7.75 14.375) scale(0.9) translate(-7.75 -14.375)" />
              <path d="M12 12L20.5 7.25V16.75L12 21.5Z" transform="translate(16.25 14.375) scale(0.9) translate(-16.25 -14.375)" />
            </svg>
            PRE-BUILT HOMEPAGES
          </div>

          <h2 ref={headingRef} className="text-3xl md:text-5xl font-semibold text-[#0c1e21] tracking-tight max-w-4xl mx-auto">
            {'Explore'.split('').map((ch, i) => (
              <span key={'a' + i} className="inline-block">
                {ch}
              </span>
            ))}

            <span className="md:w-4" />

            <span className="relative inline-flex items-center justify-center px-4 py-2">
              <img src={title} alt="circle" className="absolute inset-0 w-full h-full object-contain" />
              <span className="relative z-10 text-[48px] text-[#1e8a8a] font-semibold leading-none translate-x-[3px] -translate-y-[3px]">
                11+
              </span>
            </span>

            <span className="md:w-4" />

            {'ready-to-use websites'.split('').map((ch, i) => (
              <span key={'b' + i} className="inline-block">
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}

            <br className="hidden md:block" />

            {'for Corporate Business'.split('').map((ch, i) => (
              <span key={'c' + i} className="inline-block">
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </h2>

          <p ref={paraRef} className="text-gray-600 text-sm md:text-base mt-4 max-w-xl mx-auto font-normal leading-relaxed">
            Experience a clean, modern design built for business success. Intuitive navigation ensures every decision is effortless.
          </p>
        </div>

        <div className="max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cardsData.map((card, index) => (
            <div
              key={card.id}
              ref={(ele) => (cardsRef.current[index] = ele)}
              className="group relative bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between overflow-hidden"
            >
              <div className="relative overflow-hidden rounded-lg">
                <img src={card.img} alt={card.title} className="w-full h-auto object-cover" />

                <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-[#0c1e21]/70 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100">
                  <Link
                    to="/home-page"
                    className="group/btn inline-flex items-center gap-3 rounded-full bg-white py-2 pl-7 pr-2 font-semibold text-black transition-all duration-500 ease-out active:scale-95 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <span className="relative block h-[1.5em] overflow-hidden leading-[1.5em]">
                      <span className="block transition-transform duration-300 ease-out group-hover/btn:-translate-y-full">
                        Explore Demo
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-full block whitespace-nowrap transition-transform duration-300 ease-out group-hover/btn:-translate-y-full"
                      >
                        Explore Demo
                      </span>
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0c1e21] text-amber-50 transition-transform duration-300 ease-out group-hover/btn:scale-110">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5 transition-transform duration-300 ease-out group-hover/btn:rotate-45"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path d="M7 17L17 7M9 7h8v8" />
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>

              <h3 className="text-lg font-[550] text-gray-800 text-center mt-6 mb-2">{card.title}</h3>
            </div>
          ))}
        </div>
      </div>

      <section className="bg-[#e9efed] p-4 pb-0">
        <div
          className="relative overflow-hidden rounded-2xl bg-[#0c1e21] bg-cover bg-center px-6 py-16 text-white md:px-10 lg:py-24"
          style={{ backgroundImage: `url(${fg})` }}
        >
          <div className="absolute" />

          <div className="relative z-10 mx-auto mb-14 flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span
                ref={badge2Ref}
                className="inline-flex items-center gap-2 rounded-md border border-dashed border-white/15 px-4 py-1 text-[14px] font-bold uppercase tracking-widest"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="#1e8a8a"
                  stroke="#1e8a8a"
                  strokeWidth="0.6"
                  strokeLinejoin="round"
                >
                  <path d="M12 2.5L20.5 7.25L12 12L3.5 7.25Z" transform="translate(12 7.25) scale(0.9) translate(-12 -7.25)" />
                  <path d="M3.5 7.25L12 12V21.5L3.5 16.75Z" transform="translate(7.75 14.375) scale(0.9) translate(-7.75 -14.375)" />
                  <path d="M12 12L20.5 7.25V16.75L12 21.5Z" transform="translate(16.25 14.375) scale(0.9) translate(-16.25 -14.375)" />
                </svg>
                Key Features
              </span>
              <h2 ref={heading2Ref} className="mt-5 max-w-3xl text-4xl font-medium leading-tight md:text-5xl lg:text-5xl">
                {'Packed with powerful features for seamless website building'.split('').map((ch, i) => (
                  <span key={i}>{ch}</span>
                ))}
              </h2>
            </div>
            <p ref={para2Ref} className="max-w-sm text-md mb-5 leading-relaxed text-white/60">
              Build stunning, responsive websites effortlessly with powerful features designed for speed, flexibility, and user experience.
            </p>
          </div>

          <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card, index) => (
              <div
                key={card.title}
                ref={(ele) => (cards2Ref.current[index] = ele)}
                className="group flex flex-col gap-12 rounded-lg border border-white/15 bg-white/[0.02] p-7 pb-10 transition-colors duration-300"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/5 group-hover:animate-rubber-band">
                  <card.icon aria-hidden="true" className="h-8 w-8" />
                </span>
                <div>
                  <h3 className="text-xl font-medium">{card.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-white/60">{card.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="px-4 bg-[#e9efed] pt-0">
        <section id="testimonials" className="relative rounded-2xl overflow-hidden bg-[#dde7e3] px-4 pb-9 py-20">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/4 lg:block"
            style={patternStyle('right')}
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/4 lg:block"
            style={patternStyle('left')}
          />

          <div className="relative z-10 mx-auto max-w-[1310px]">
            <div className="mx-auto mb-14 text-center">
              <span
                ref={badge3Ref}
                className="inline-flex items-center gap-2 rounded-md border border-dashed border-teal-700/40 px-4 py-1 text-md font-bold uppercase tracking-widest text-[#0c1e21]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="#1e8a8a"
                  stroke="#1e8a8a"
                  strokeWidth="0.6"
                  strokeLinejoin="round"
                >
                  <path d="M12 2.5L20.5 7.25L12 12L3.5 7.25Z" transform="translate(12 7.25) scale(0.9) translate(-12 -7.25)" />
                  <path d="M3.5 7.25L12 12V21.5L3.5 16.75Z" transform="translate(7.75 14.375) scale(0.9) translate(-7.75 -14.375)" />
                  <path d="M12 12L20.5 7.25V16.75L12 21.5Z" transform="translate(16.25 14.375) scale(0.9) translate(-16.25 -14.375)" />
                </svg>
                Client Feedback
              </span>

              <h2 ref={heading3Ref} className="mx-auto mt-5 max-w-2xl font-semibold text-4xl leading-tight text-[#0c1e21] md:text-5xl">
                {'  Client testimonials that speak for themselves'.split('').map((ch, i) => (
                  <span key={i}>{ch}</span>
                ))}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-[30px] md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((r, index) => (
                <div
                  key={r.name}
                  ref={(ele) => (cards3Ref.current[index] = ele)}
                  className="rounded-lg bg-white px-[30px] pb-[30px] pt-[44px]"
                >
                  <span className="inline-block rounded-full bg-[#eef2f1] px-2.5 py-1 text-[15px] leading-none tracking-[2px] text-teal-600">
                    ★★★★★
                  </span>
                  <p className="mt-5 min-h-[104px] font-semibold text-lg leading-[1.6] text-[#445169]">
                    "{r.before}
                    <span className="text-[#0c1e21] underline underline-offset-2">{r.highlight}</span>
                    {r.after}"
                  </p>
                  <div className="mt-[30px] flex items-center gap-3 border-t border-dotted border-gray-300 pt-[30px]">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#7be33b]">
                      <img src={avatar} alt="" className="h-5 w-5" />
                    </span>
                    <div className="leading-tight">
                      <h4 className="text-[18px] font-semibold text-[#0c1e21]">{r.name}</h4>
                      <p className="mt-1 text-[14px] text-gray-500">{r.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Democards;