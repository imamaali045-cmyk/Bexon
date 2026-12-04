import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
import { FiArrowUpRight, FiGrid, FiHeadphones, FiGlobe, FiSettings } from 'react-icons/fi';
import { LuLightbulb, LuTrophy, LuUsers, LuHeadset, LuChevronsRight } from 'react-icons/lu';
import aboutImg from '../images/about-5.webp';
import svc1 from '../images/service-2.webp';
import svc2 from '../images/service-3.webp';
import svc3 from '../images/service-4.webp';
import svc4 from '../images/service-6.webp';




gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: <LuLightbulb className="h-16 w-16" strokeWidth={1.2} />,
    title: 'Innovative Solutions',
    text: 'We stay ahead of the leveraging cutting-edge technologies and strategies to keep.',
    href: '/services',
  },
  {
    icon: <LuTrophy className="h-16 w-16" strokeWidth={1.2} />,
    title: 'Award-Winning',
    text: 'Recognized by industry leaders, our award-winning team has a proven record.',
    href: '/services',
  },
  {
    icon: <LuUsers className="h-16 w-16" strokeWidth={1.2} />,
    title: 'Expert Team',
    text: 'Our team is always available to address your concerns, providing quick and solution.',
    href: '/team',
  },
  {
    icon: <LuHeadset className="h-16 w-16" strokeWidth={1.2} />,
    title: 'Dedicated Support',
    text: 'Our team is always available to address your concerns, providing quick and effective.',
    href: '/contact',
  },
];

const aboutCards = [
  {
    title: 'Our Mission',
    text: 'Our mission is to empower businesses through innovative best solution, exceptional service.',
    points: ['Innovation & Excellence', 'Exceptional Customer', 'Business Growth'],
  },
  {
    title: 'Our Vision',
    text: 'Our vision is to become a global leader in providing transformative business solutions.',
    points: ['Global Leadership', 'Transformative Impact', 'Sustainable Success'],
  },
];

const progress = [
  { label: 'Revenue', value: 82 },
  { label: 'Satisfaction', value: 90 },
];


////// services ////////


const services = [
  {
    icon: <FiGrid className="h-9 w-9" strokeWidth={1.5} />,
    title: 'Business Strategy Development',
    text: 'Through a combination of data-driven insights and innovative approaches, we work closely with you to develop customized.',
    img: svc1,
  },
  {
    icon: <FiHeadphones className="h-9 w-9" strokeWidth={1.5} />,
    title: 'Customer Experience Solutions',
    text: 'Customer Experience Solutions are designed to enhance every touchpoint of your customer journey, from first interaction.',
    img: svc2,
  },
  {
    icon: < FiGlobe className="h-9 w-9" strokeWidth={1.5} />,
    title: 'Sustainability and ESG Consulting',
    text: 'Provide tailored strategies that not only drive long-term value but also build trust with stakeholders, investors.',
    img: svc3,
  },
  {
    icon: <FiSettings className="h-9 w-9" strokeWidth={1.5} />,
    title: 'Training and Development Programs',
    text: 'Training and Development Programs are designed to empower employees with the skills, knowledge, and tools they need.',
    img: svc4,
  },
];




const HomeFeatures = () => {
  const scope = useRef(null);

  useGSAP(
    () => {
      gsap.from('.feat-head', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.feat-head', start: 'top 85%' },
      });
      // white cards: right se left slide-in (template jaisa), ek ke baad ek
      gsap.from('.feat-card', {
        x: 200,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: { trigger: '.feat-grid', start: 'top 85%' },
      });

      /* ---------- About section ---------- */
      gsap.from('.about-img', {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about-wrap', start: 'top 80%' },
      });
      gsap.from('.about-text', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.about-wrap', start: 'top 80%' },
      });
      gsap.from('.about-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: { trigger: '.about-cards', start: 'top 88%' },
      });

     ///////// count logic /////////////
     
      const observers = [];

      gsap.utils.toArray('.prog-item').forEach((el, i) => {
        const target = Number(el.dataset.value);
        const num = el.querySelector('.prog-num');
        const bar = el.querySelector('.prog-bar');
        const counter = { v: 0 };

const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.5, paused: true });

tl.fromTo(bar, { width: '0%' }, { width: `${target}%`, duration: 1.2, ease: 'power2.out' }, 0);
tl.fromTo(
  counter,
  { v: 0 },
  { v: target, duration: 1.2, ease: 'power2.out', onUpdate: () => { num.textContent = `${Math.round(counter.v)}%`; } },
  0
);
        const io = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              tl.play();
            } else {
              tl.pause();
            }
          },
          { threshold: 0.2 }
        );
        io.observe(el);
        observers.push(io);
      });

      /* ---------- Services section ---------- */
      gsap.from('.svc-head', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.svc-head', start: 'top 85%' },
      });
      gsap.from('.svc-row', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.12,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.svc-list', start: 'top 85%' },
      });
      gsap.from('.svc-btn', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.svc-btn', start: 'top 95%' },
      });

      const rows = gsap.utils.toArray('.svc-row');
      const cleanups = [];

      rows.forEach((row) => {
        const img = row.querySelector('.svc-img');
        gsap.set(img, { autoAlpha: 0, scale: 0.6 });

        const enter = () =>
          gsap.to(img, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
        const leave = () =>
          gsap.to(img, { autoAlpha: 0, scale: 0.6, duration: 0.4, ease: 'power2.in', overwrite: 'auto' });

        row.addEventListener('mouseenter', enter);
        row.addEventListener('mouseleave', leave);
        cleanups.push(() => {
          row.removeEventListener('mouseenter', enter);
          row.removeEventListener('mouseleave', leave);
        });
      });

      return () => {
        observers.forEach((o) => o.disconnect());
        cleanups.forEach((fn) => fn());
      };
    },
    { scope }
  );

  return (
    <div ref={scope}>
      {/* ================= FEATURES ================= */}
      <section className="overflow-x-clip bg-[#e9efed] px-4 pb-20 pt-16 sm:px-8 lg:pt-24">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-12 flex flex-col items-center text-center">
            <div className="feat-head flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-[#1f8a88]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M12 1.5 21 6.7v10.6L12 22.5 3 17.3V6.7L12 1.5Zm0 2.3L6.2 7.1 12 10.4l5.8-3.3L12 3.8Zm-7 4.9v7.5l6 3.5v-7.5L5 8.7Zm14 0-6 3.5v7.5l6-3.5V8.7Z" />
              </svg>
              Choose the best
            </div>
            <h2 className="feat-head mt-4 text-4xl font-medium leading-[1.15] tracking-tight text-[#0c1e21] sm:text-5xl">
              Empowering Business
              <br />
              with Expertise.
            </h2>
          </div>

          <div className="feat-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="feat-card group flex flex-col rounded-xl bg-white p-8 text-[#0c1e21] transition-colors duration-500 hover:bg-[#2f9a92] hover:text-white"
              >
                <div className="text-[#2f9a92] transition-colors duration-500 group-hover:text-white">{f.icon}</div>

                <h3 className="mt-10 text-2xl font-medium tracking-tight">{f.title}</h3>
                <p className="mt-4 flex-1 text-base leading-relaxed text-[#0c1e21]/65 transition-colors duration-500 group-hover:text-white/90">
                  {f.text}
                </p>

                <a href={f.href} className="mt-8 inline-flex items-center gap-3 font-semibold">
                  Read More
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0c1e21] text-white">
                    <FiArrowUpRight className="text-lg transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="bg-[#e9efed] px-4 pb-20 sm:px-8">
        <div className="about-wrap relative mx-auto max-w-[1400px] overflow-hidden rounded-3xl bg-[#d7e5e1] p-5 sm:p-8 lg:p-12">
          {/* diagonal lines on left & right edges */}
          <div aria-hidden="true" className="bg-[repeating-linear-gradient(135deg,rgba(12,30,33,0.09)_0,rgba(12,30,33,0.09)_1px,transparent_1px,transparent_10px)] pointer-events-none absolute inset-y-0 left-0 hidden w-10 sm:block lg:w-12" />
          <div aria-hidden="true" className="bg-[repeating-linear-gradient(135deg,rgba(12,30,33,0.09)_0,rgba(12,30,33,0.09)_1px,transparent_1px,transparent_10px)] pointer-events-none absolute inset-y-0 right-0 hidden w-10 sm:block lg:w-12" />

          <div className="relative grid items-stretch gap-10 lg:grid-cols-[5fr_7fr]">
            {/* Left: image + progress card */}
            <div className="about-img relative min-h-[420px] overflow-hidden rounded-xl lg:min-h-[560px]">
              <img src={aboutImg} alt="Business meeting" className="absolute inset-0 h-full w-full object-cover" />

              <div className="absolute bottom-0 left-0 w-[85%] rounded-tr-3xl bg-[#d7e5e1] pr-5 pt-5 sm:w-[68%]">
  <div className="rounded-2xl bg-white p-8">
    <h4 className="text-2xl font-semibold tracking-tight text-[#0c1e21]">Business Progress</h4>

    <div className="mt-6 space-y-6">
      {progress.map((p) => (
        <div key={p.label} className="prog-item" data-value={p.value}>
          <div className="flex items-center justify-between text-base font-bold text-[#0c1e21]/70">
            <span>{p.label}</span>
            <span className="prog-num">0%</span>
          </div>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#d7e5e1]">
            <div className="prog-bar h-full rounded-full bg-[#1f8a88]" style={{ width: '0%' }} />
          </div>
        </div>
      ))}
    </div>
  </div>
</div>



            </div>

            {/* Right: content */}
            <div className="flex flex-col justify-center">
              <div className="about-text flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-[#1f8a88]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M12 1.5 21 6.7v10.6L12 22.5 3 17.3V6.7L12 1.5Zm0 2.3L6.2 7.1 12 10.4l5.8-3.3L12 3.8Zm-7 4.9v7.5l6 3.5v-7.5L5 8.7Zm14 0-6 3.5v7.5l6-3.5V8.7Z" />
                </svg>
                Get to know us
              </div>

              <h2 className="about-text mt-4 text-4xl font-medium leading-[1.15] tracking-tight text-[#0c1e21] sm:text-5xl">
                Driving Innovation and Excellence for Sustainable Corporate Success Worldwide.
              </h2>

              <div className="about-cards mt-10 grid gap-6 sm:grid-cols-2">
                {aboutCards.map((c) => (
                  <div key={c.title} className="about-card rounded-xl bg-white p-7">
                    <h3 className="text-2xl  font-bold tracking-tight text-[#0c1e21]">{c.title}</h3>
                    <p className="mt-3 text-lg leading-relaxed text-[#0c1e21]/65">{c.text}</p>

                   <ul className="mt-5 space-y-3">
  {c.points.map((pt) => (
    <li key={pt} className="flex items-center gap-2 text-base font-medium text-[#0c1e21]/80">
      <LuChevronsRight className="h-5 w-5 shrink-0 text-[#2f9a92]" strokeWidth={3} />
      {pt}
    </li>
  ))}
</ul>
                  </div>
                ))}
              </div>

       <a
  href="#demos"
  className="group mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#1f8a88] px-6 py-3 font-semibold text-white"
>
  <span className="relative flex h-[1.5em] items-center overflow-hidden leading-[1.5em]">
    <span className="block whitespace-nowrap transition-transform duration-300 ease-out group-hover:-translate-y-full">
      Learn About Us
    </span>
    <span
      aria-hidden="true"
      className="absolute left-0 top-full block whitespace-nowrap transition-transform duration-300 ease-out group-hover:-translate-y-full"
    >
           Learn About Us
    </span>
  </span>

  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0c1e21]  transition-transform duration-300 ease-out group-hover:scale-110">
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 transition-transform duration-300 ease-out group-hover:rotate-45"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  </span>
</a>
            </div>
          </div>
        </div>
      </section>


      {/* ================= SERVICES 2 ================= */}
      <section className="bg-[#e9efed] px-4 pb-24 sm:px-8">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-12 flex flex-col items-center text-center">
            <div className="svc-head flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-[#1f8a88]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M12 1.5 21 6.7v10.6L12 22.5 3 17.3V6.7L12 1.5Zm0 2.3L6.2 7.1 12 10.4l5.8-3.3L12 3.8Zm-7 4.9v7.5l6 3.5v-7.5L5 8.7Zm14 0-6 3.5v7.5l6-3.5V8.7Z" />
              </svg>
              Our services
            </div>
            <h2 className="svc-head mt-4 text-4xl font-medium leading-[1.15] tracking-tight text-[#0c1e21] sm:text-5xl">
              Tailor Business Solutions
              <br />
              for Corporates.
            </h2>
          </div>

          <div className="svc-list relative flex flex-col gap-5">
            {services.map((s) => (
              <div
                key={s.title}
                className="svc-row group relative flex flex-col gap-5 rounded-xl bg-white px-6 py-8 transition-colors duration-500 hover:bg-[#2f9a92] sm:px-10 lg:flex-row lg:items-center lg:justify-between"
              >
                {/* row  hover image */}
                <div className="pointer-events-none absolute inset-0 z-30 hidden items-center justify-center lg:flex">
                  <div className="svc-img invisible h-[300px] w-[280px] shrink-0 overflow-hidden rounded-xl opacity-0">
                    <img src={s.img} alt="" className="h-full w-full object-cover" />
                  </div>
                </div>

                <div className="flex items-center gap-5 lg:w-[38%]">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/70 bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,#e4f1ef_55%,#c6dfdb_100%)] text-[#2f9a92] shadow-[inset_0_0_0_1px_rgba(47,154,146,0.12)] transition-colors duration-500 group-hover:border-white/15 group-hover:bg-[radial-gradient(circle_at_30%_25%,#339f97_0%,#2a8d85_100%)] group-hover:text-[#ffffff] sm:h-20 sm:w-20">
                    {s.icon}
                  </span>
                  <h3 className="text-2xl font-bold leading-snug tracking-tight text-[#0c1e21] transition-colors duration-500 group-hover:text-white">
                    {s.title}
                  </h3>
                </div>

                <p className="text-base leading-relaxed text-[#0c1e21]/65 transition-colors duration-500 group-hover:text-white/90 lg:w-[34%]">
                  {s.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-22 flex justify-center">
          
            <a
  href="#demos"
              className="svc-btn group mt-8 inline-flex items-center gap-3 rounded-full bg-[#1f8a88] py-2 pl-7 pr-2 font-semibold text-white"
>
              <span className="relative block h-[1.5em] overflow-hidden leading-[1.5em]">
                <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                more services
                </span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-full block whitespace-nowrap transition-transform duration-300 ease-out group-hover:-translate-y-full"
                >
                  more services
                </span>
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0c1e21] transition-transform duration-300 ease-out group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform duration-300 ease-out group-hover:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomeFeatures;