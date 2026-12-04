import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowUp, FiClock, FiSend } from 'react-icons/fi';
import { FaFacebookF, FaInstagram, FaXTwitter, FaLinkedinIn } from 'react-icons/fa6';
import award1 from '../images/award-logo-white-1.webp';
import award2 from '../images/award-logo-white-2.webp';


gsap.registerPlugin(ScrollTrigger);

const socials = [
  { label: 'Facebook', Icon: FaFacebookF, href: '#' },
  { label: 'Instagram', Icon: FaInstagram, href: '#' },
  { label: 'X', Icon: FaXTwitter, href: '#' },
  { label: 'LinkedIn', Icon: FaLinkedinIn, href: '#' },
];

const services = [
  'Customer Experience',
  'Training Programs',
  'Business Strategy',
  'Training Program',
  'ESG Consulting',
  'Development Hub',
];

const resources = [
  { label: 'Contact us', href: '#' },
  { label: 'Team Member', href: '#' },
  { label: 'Recognitions', href: '#' },
  { label: 'Careers', href: '#', badge: 'NEW' },
  { label: 'News', href: '#' },
  { label: 'Feedback', href: '#' },
];


const hatch =
  'bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.06)_0,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_10px)]';

/* ---------- Logo ---------- */
const Logo = () => (
  <a href="/" className="inline-flex items-center gap-3" aria-label="Bexon">
    <svg viewBox="0 0 48 52" className="h-12 w-11" aria-hidden="true">
      <path d="M24 1 45 12.5 24 24 3 12.5Z" fill="#43c6bb" />
      <path d="M3 12.5 24 24v27L3 39.5Z" fill="#1f8c88" />
      <path d="M45 12.5 24 24v27l21-11.5Z" fill="#2aa59c" />
    </svg>
    <span className="text-5xl font-medium leading-none tracking-tight text-white">Bexon</span>
  </a>
);

/* ---------- Award badge (laurel + number + label) ---------- */
const leafAngles = (from, to, count) =>
  Array.from({ length: count }, (_, i) => from + ((to - from) * i) / (count - 1));

const Award = ({ value, label }) => {
  const cx = 60;
  const cy = 50;
  const r = 40;
  const leaf = (a) => {
    const rad = (a * Math.PI) / 180;
    const x = cx + r * Math.cos(rad);
    const y = cy - r * Math.sin(rad);
    return (
      <ellipse
        key={a}
        cx={x}
        cy={y}
        rx="3.4"
        ry="7.5"
        transform={`rotate(${-a} ${x} ${y})`}
        fill="#fff"
      />
    );
  };

  return (
    <div className="relative h-[4.6rem] w-[6.6rem] shrink-0">
      <svg viewBox="0 0 120 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {leafAngles(118, 242, 8).map(leaf)}
        {leafAngles(-62, 62, 8).map(leaf)}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <span className="text-2xl font-medium leading-none">{value}</span>
        <span className="mt-1 whitespace-pre-line text-center text-[0.5rem] font-medium uppercase leading-[1.25] tracking-[0.08em]">
          {label}
        </span>
      </div>
    </div>
  );
};

/* ---------- Scroll to top (progress ring) ---------- */
const ScrollTop = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const R = 34;
  const C = 2 * Math.PI * R;

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-white text-2xl text-[#0c1e21] shadow-lg transition-all duration-300 sm:h-[4.5rem] sm:w-[4.5rem] ${
        progress > 0.02 ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <svg viewBox="0 0 72 72" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="36" cy="36" r={R} fill="none" stroke="#2f9a92" strokeOpacity="0.2" strokeWidth="2" />
        <circle
          cx="36"
          cy="36"
          r={R}
          fill="none"
          stroke="#2f9a92"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - progress)}
        />
      </svg>
      <FiArrowUp className="relative" />
    </button>
  );
};

/* ---------- Footer ---------- */
const HomeFooter = () => {
  const [email, setEmail] = useState('');
  const [agree, setAgree] = useState(false);
  const footerRef = useRef(null);

  // footer: /////
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: '.ft-box', start: 'top 80%', once: true },
        });
        tl.from('.ft-col', { y: 50, opacity: 0, duration: 1, stagger: 0.15, clearProps: 'transform,opacity' }, 0)
          .from('.ft-awards', { y: 40, opacity: 0, duration: 0.9, clearProps: 'transform,opacity' }, 0.5)
          .from('.ft-news', { y: 60, opacity: 0, duration: 1, clearProps: 'transform,opacity' }, 0.65)
          .from('.ft-bar', { opacity: 0, duration: 0.9, clearProps: 'opacity' }, 1);
      });
      return () => mm.revert();
    },
    { scope: footerRef }
  );

  const onSubmit = (e) => {
    e.preventDefault();
    // yahan apni subscribe API call laga lein
    setEmail('');
    setAgree(false);
  };


const linkClass = 'text-[0.95rem] text-[#99a0a0] transition-colors duration-300 hover:text-white';
  const headingClass = 'text-2xl font-semibold tracking-tight text-white';

  return (
    <footer ref={footerRef} className="bg-[#e9efed] px-4 pb-5 pt-2 sm:px-5">
      <div className="ft-box relative mx-auto max-w-[1920px] overflow-hidden rounded-2xl bg-[#0c1e21]">
        {/* diagonal lines decoration: left & right */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-0 h-full w-[22%] ${hatch} [mask-image:linear-gradient(to_right,black,transparent)]`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute right-0 top-0 h-full w-[22%] ${hatch} [mask-image:linear-gradient(to_left,black,transparent)]`}
        />

        <div className="relative px-6 pb-14 pt-16 sm:px-10 lg:px-[3.6rem] lg:pt-36">
          <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.55fr_1.17fr_1fr_0.85fr] lg:gap-y-32">
            {/* brand */}
            <div className="ft-col">
              <Logo />
              <p className="mt-8 max-w-[20rem] text-xl leading-relaxed text-[#99a0a0] sm:text-[1.1rem]">
                Developing personalze our customer journeys to increase satisfaction &amp; loyalty of our
                expansion.
              </p>
              <div className="mt-9 flex items-center gap-2">
                {socials.map(({ label, Icon, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/25 text-base text-[#0c1e21]/80 transition-colors duration-400 hover:bg-[#2f9a92] hover:text-white  transition-all  hover:-translate-y-0.5"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            {/* services */}
            <div className="ft-col">
              <h3 className={headingClass}>Services</h3>
              <ul className="mt-10 flex flex-col gap-3">
                {services.map((s) => (
                  <li key={s}>
                    <a href="#" className={linkClass}>
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* resources */}
            <div className="ft-col">
              <h3 className={headingClass}>Resources</h3>
              <ul className="mt-10 flex flex-col gap-3">
                {resources.map(({ label, href, badge }) => (
                  <li key={label} className="flex items-center gap-2 sm:text-sm">
                    <a href={href} className={linkClass}>
                      {label}
                    </a>
                    {badge && (
                      <span className="rounded-full bg-[#2f9a92] px-2 py-0.5 text-[0.68rem] font-bold leading-none text-white">
                        {badge}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* office */}
            <div className="ft-col">
              <h3 className={headingClass}>Our Office</h3>
              <address className="mt-10 not-italic">
                <p className="text-lg leading-relaxed text-white/70 sm:text-sm">
                  993 Renner Burg, West Rond, MT 94251-030, USA.
                </p>
                <p className="mt-3 text-lg font-semibold text-white sm:text-sm">
                  <a href="tel:+10095447818">P: +1 (009) 544-7818</a>
                </p>
                <p className="mt-2 text-lg font-semibold text-white sm:text-sm">
                  <a href="mailto:support@bexon.com">M: support@bexon.com</a>
                </p>
                <p className="mt-6 flex items-center gap-3 text-lg text-white/70 sm:text-sm">
                  <FiClock className="shrink-0 text-2xl text-[#2f9a92]" />
                  Mon-Fri 10am-10pm
                </p>
              </address>
            </div>

            {/* awards (left, newsletter) */}
            <div className="ft-awards flex items-end gap-4 sm:col-span-2 lg:col-span-1 lg:col-start-1 lg:row-start-2">
             <img src={award1} alt="award img" />
              <img src={award2} alt="award img" />
            </div>

            {/* newsletter */}
            <div className="ft-news rounded-xl border border-white/10 bg-white/[0.12] p-6 sm:col-span-2 sm:p-8 lg:col-span-3 lg:col-start-2 lg:row-start-2 lg:p-9">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.5fr] lg:gap-10">
                <h3 className="max-w-[16rem] text-4xl font-normal leading-[1.12] tracking-tight text-white sm:text-[2.2rem]">
                  Subscribe to Our Newsletter.
                </h3>

                <form onSubmit={onSubmit}>
                  <div className="flex h-[3.7rem] items-center rounded-lg bg-white/[0.12] pl-6 pr-5">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter email"
                      className="h-full min-w-0 flex-1 bg-transparent text-lg text-white placeholder:text-white/60 focus:outline-none"
                    />
                    <span aria-hidden="true" className="mx-5 h-6 w-px bg-white/25" />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="text-2xl text-[#2f9a92] transition-transform duration-300 hover:scale-110"
                    >
                      <FiSend />
                    </button>
                  </div>

                  <label className="mt-5 flex cursor-pointer items-center gap-3 text-base text-white/70 sm:text-lg">
                    <input
                      type="checkbox"
                      checked={agree}
                      onChange={(e) => setAgree(e.target.checked)}
                      className="h-5 w-5 shrink-0 cursor-pointer appearance-none rounded border border-white/50 bg-transparent checked:border-[#2f9a92] checked:bg-[#2f9a92]"
                    />
                    <span>
                      Agree to our <strong className="font-semibold text-white">Terms &amp; Condition?</strong>
                    </span>
                  </label>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="ft-bar relative bg-[#2f9a92] px-6 py-6 text-center text-lg text-white sm:text-xl">
          © 2026 Bexon All right reserved
        </div>
      </div>
    </footer>
  );
};

export default HomeFooter;