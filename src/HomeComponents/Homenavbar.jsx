import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import styles from './home.module.css'
import { IoLocationOutline } from 'react-icons/io5';
import { FiPhoneCall, FiSearch, FiChevronDown, FiMenu, FiX, FiArrowUpRight, FiGrid, FiHeadphones, FiGlobe, FiSettings, FiMonitor, FiPieChart } from 'react-icons/fi';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';

import logoDark from './../images/logo2.webp';
import serviceAd from './../images/service-ad-img.webp';
import badgeIcon from './../images/check_img.png';
import home1 from './../images/home-1.webp';
import home2 from './../images/home-2.webp';
import home3 from './../images/home-3.webp';
import home4 from './../images/home-4.webp';
import home5 from './../images/home-5.webp';
import home6 from './../images/home-6.webp';
import home7 from './../images/home-7.webp';
import home8 from './../images/home-8.webp';
import home9 from './../images/home-9.webp';
import home10 from './../images/home-10.webp';
import home11 from './../images/home-11.webp';
import comingSoon from './../images/comming-soon.webp';

const SHOW_AFTER = 200;

const homeDemos = [
  { title: 'Homepage - 01', img: home1, href: '/' },
  { title: 'Homepage - 02', img: home2, href: '/home-2' },
  { title: 'Homepage - 03', img: home3, href: '/home-3' },
  { title: 'Homepage - 04', img: home4, href: '/home-4' },
  { title: 'Homepage - 05', img: home5, href: '/home-5' },
  { title: 'Homepage - 06', img: home6, href: '/home-6' },
  { title: 'Homepage - 07', img: home7, href: '/home-7' },
  { title: 'Homepage - 08', img: home8, href: '/home-8', tag: 'NEW' },
  { title: 'Homepage - 09', img: home9, href: '/home-9', tag: 'NEW' },
  { title: 'Homepage - 10', img: home10, href: '/home-10', tag: 'NEW' },
  { title: 'Homepage - 11', img: home11, href: '/home-11', tag: 'NEW' },
  { title: 'Coming soon', img: comingSoon, href: null },
];

const pagesColumns = [
  {
    title: 'Main Pages',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Our history', href: '/history', tag: 'HOT' },
      { label: 'Team', href: '/team' },
      { label: 'Team details', href: '/team-details' },
      { label: 'Careers', href: '/careers', tag: 'NEW' },
      { label: 'Careers details', href: '/careers-details' },
      { label: 'Pricing plan', href: '/pricing' },
      { label: 'Feedbacks', href: '#' },
      { label: 'Faq', href: '/faq' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Other Pages',
    links: [
      { label: 'Services', href: '/services' },
      { label: 'Service details', href: '/service-details' },
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'Portfolio details', href: '/portfolio-details' },
      { label: 'Error 404', href: '/error' },
      { label: 'Blog grid', href: '/blog-grid', tag: 'NEW' },
      { label: 'Blog list', href: '/blog-list', tag: 'NEW' },
      { label: 'Blog standard', href: '/blog' },
      { label: 'Blog details', href: '/blog-details' },
      { label: 'Our gallery', href: '/gallery', tag: 'NEW' },
    ],
  },
  {
    title: 'Shop Pages',
    links: [
      { label: 'Shop', href: '/shop', tag: 'HOT' },
      { label: 'Shop details', href: '/shop-details' },
      { label: 'Cart', href: '/cart' },
      { label: 'Checkout', href: '/checkout' },
      { label: 'Wishlist', href: '/wishlist', tag: 'NEW' },
      { label: 'My account', href: '/login' },
      { label: 'Login', href: '/login' },
      { label: 'Registration', href: '/login' },
      { label: 'Coming soon', href: '/coming-soon' },
      { label: 'Term & conditions', href: '/terms-and-conditions' },
    ],
  },
];

const servicesLinks = [
  { label: 'Business Strategy Development', href: '/service-details', icon: FiGrid },
  { label: 'Customer Experience Solutions', href: '/service-details', icon: FiHeadphones },
  { label: 'Sustainability and ESG Consulting', href: '/service-details', icon: FiGlobe },
  { label: 'Training and Development Programs', href: '/service-details', icon: FiSettings },
  { label: 'IT Support & Maintenance', href: '/service-details', icon: FiMonitor },
  { label: 'Marketing Strategy & Campaigns', href: '/service-details', icon: FiPieChart },
];

const portfolioLinks = [
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Portfolio Details', href: '/portfolio-details' },
];

const blogLinks = [
  { label: 'Blog', href: '/blog' },
  { label: 'Blog Grid', href: '/blog-grid' },
  { label: 'Blog Right Sidebar', href: '/blog-right-sidebar' },
  { label: 'Blog Details', href: '/blog-details' },
];

const socials = [
  { icon: FaFacebookF, href: 'https://www.facebook.com/', label: 'Facebook' },
  { icon: FaInstagram, href: 'https://www.instagram.com/', label: 'Instagram' },
  { icon: FaXTwitter, href: 'https://x.com/', label: 'X' },
  { icon: FaLinkedinIn, href: 'https://www.linkedin.com/', label: 'LinkedIn' },
];

const Tag = ({ type }) => (
  <span
    className={`ml-2 inline-block rounded-full px-2 py-[2px] text-[10px] font-semibold leading-none text-white ${
      type === 'HOT' ? 'bg-red-600' : 'bg-[#1f8a88]'
    }`}
  >
    {type}
  </span>
);

const topLinkClass =
  'flex h-full items-center gap-1 text-[17px] font-medium text-[black] transition-colors duration-300 hover:text-[#1f8a88]';

const NavItem = ({ label, href, active, children, relative = true }) => (
  <li className={`group/nav flex h-full items-center ${relative ? 'relative' : ''}`}>
    <a href={href} className={`${topLinkClass} ${active ? 'text-[#1f8a88]' : ''}`}>
      {label}
      {children && (
        <FiChevronDown className="mt-0.5 text-sm transition-transform duration-300 group-hover/nav:rotate-180 group-focus-within/nav:rotate-180" />
      )}
    </a>
    {children}
  </li>
);

const Panel = ({ className = '', children }) => (
  <div
    className={`invisible absolute top-full z-50 translate-y-3 pt-2 opacity-0 transition-all duration-300 ease-out group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100 group-focus-within/nav:visible group-focus-within/nav:translate-y-0 group-focus-within/nav:opacity-100 ${className}`}
  >
    {children}
  </div>
);

const ListDropdown = ({ links, width = 'w-56' }) => (
  <Panel className="left-0">
    <ul className={`${width} -mt-2  rounded-xl bg-white p-2 shadow-[0_20px_50px_rgba(12,30,33,0.15)]`}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            className="block rounded-lg px-3 py-2 text-[17px] font-[500] leading-snug text-[black]/80 transition-all duration-300  hover:pl-5 hover:text-[#1f8a88]"
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  </Panel>
);

const ServicesDropdown = ({ links }) => (
  <Panel className="left-0">
    <ul className="w-[310px] -mt-2  overflow-hidden rounded-xl bg-white shadow-[0_20px_50px_rgba(12,30,33,0.15)]">
      {links.map((l) => {
        const Icon = l.icon;
        return (
          <li key={l.label} className="border-b border-[#0c1e21]/10 last:border-0">
            <a
              href={l.href}
              className="group/svc flex items-center gap-3 px-4 py-6 text-[16px] font-medium leading-snug text-[black]/80 transition-colors duration-300 hover:text-[#1f8a88]"
            >
              {/* gol icon: hover par gradient fade hota hai aur teal circle nazar aata hai */}
              <span className="relative flex h-15 w-15 shrink-0 items-center justify-center rounded-full bg-[#1f8a88] text-[25px] text-[#1f8a88] transition-colors duration-300 group-hover/svc:text-white">
                <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffffff,#cfe6e3)] transition-opacity duration-300 group-hover/svc:opacity-0" />
                {Icon && <Icon className="relative" />}
              </span>
              <span className="flex-1">{l.label}</span>
              {/* hover par chhota teer */}
              <FiArrowUpRight className="shrink-0 -translate-x-1 translate-y-1 text-2xl text-[#1f8a88] opacity-0 transition-all duration-300 group-hover/svc:translate-x-0 group-hover/svc:translate-y-0 group-hover/svc:opacity-100" />
            </a>
          </li>
        );
      })}
    </ul>
  </Panel>
);

const TalkButton = ({ className = '' }) => (
  <a
    href="/contact"
    className={`group inline-flex items-center gap-3 rounded-full bg-[#1f8a88] py-1.5 pl-6 pr-1.5 font-semibold text-white ${className}`}
  >
    <span className="relative block h-[1.5em] overflow-hidden leading-[1.5em]">
      <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">Let&apos;s Talk</span>
      <span
        aria-hidden="true"
        className="absolute left-0 top-full block whitespace-nowrap transition-transform duration-300 ease-out group-hover:-translate-y-full"
      >
        Let&apos;s Talk
      </span>
    </span>
    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0c1e21] transition-transform duration-300 ease-out group-hover:scale-110">
      <FiArrowUpRight className="text-lg transition-transform duration-300 group-hover:rotate-45" />
    </span>
  </a>
);



/* ---------- Mobile / tablet side drawer (template jaisa) ---------- */

const DrawerLogo = () => (

  <a href="/" className="inline-flex items-center gap-3" aria-label="Bexon">

    <svg viewBox="0 0 48 52" className="h-11 w-10" aria-hidden="true">

      <path d="M24 1 45 12.5 24 24 3 12.5Z" fill="#43c6bb" />

      <path d="M3 12.5 24 24v27L3 39.5Z" fill="#1f8c88" />

      <path d="M45 12.5 24 24v27l21-11.5Z" fill="#2aa59c" />

    </svg>

    <span className="text-[2.6rem] font-medium leading-none tracking-tight text-white">Bexon</span>

  </a>

);



const DemoCard = ({ l, onClose }) => (

  <a href={l.href} onClick={onClose} className="group/demo mb-4 block rounded-xl border border-white/10 p-4">

    <div className="relative overflow-hidden rounded-lg bg-[#162b2e]">

      <img src={l.img} alt={l.label} className="aspect-[3/2] w-full object-cover object-top" />

      {l.tag && (

        <span className="absolute right-2 top-2 rounded-full bg-[#1f8a88] px-2 py-[2px] text-[10px] font-semibold text-white">

          {l.tag}

        </span>

      )}

      <div className="absolute inset-0 flex items-center justify-center bg-[#0c1e21]/60 opacity-0 transition-opacity duration-300 group-hover/demo:opacity-100">

        <span className="inline-flex items-center gap-3 rounded-full bg-white/90 py-1.5 pl-5 pr-1.5 text-sm font-semibold text-[#0c1e21]">

          View Demo

          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0c1e21] text-white">

            <FiArrowUpRight />

          </span>

        </span>

      </div>

    </div>

    <h6 className="mt-4 text-center text-lg font-semibold text-white">{l.label}</h6>

  </a>

);



const MobileDrawer = ({ open, onClose, groups, activeSub, onToggle }) => {

  if (typeof document === 'undefined') return null;



  const linkHover = 'transition-colors duration-300 hover:text-[#3aa59b]';



  const renderBody = (g) => {

    if (g.groups) {

      return (

        <div className="px-5 pb-3">

          {g.groups.map((grp) => (

            <div key={grp.title} className="pb-3 pt-3">

              <h6 className="text-xl font-semibold text-white">{grp.title}</h6>

              <span className="mb-2 mt-2 block h-[3px] w-10 rounded bg-white/40" />

              <ul>

                {grp.links.map((l) => (

                  <li key={l.label} className="border-b border-white/10 last:border-0">

                    <a

                      href={l.href}

                      onClick={onClose}

                      className={`flex items-center py-3.5 text-[1.05rem] font-medium text-white ${linkHover}`}

                    >

                      {l.label}

                      {l.tag && <Tag type={l.tag} />}

                    </a>

                  </li>

                ))}

              </ul>

            </div>

          ))}

        </div>

      );

    }



    if (g.key === 'home') {

      return (

        <div className="pb-2 pt-1">

          {g.links.map((l) => (

            <DemoCard key={l.label} l={l} onClose={onClose} />

          ))}

        </div>

      );

    }



    return (

      <ul className="px-5 pb-3">

        {g.links.map((l) => (

          <li key={l.label}>

            <a href={l.href} onClick={onClose} className={`block py-3 text-[1.05rem] font-medium text-white/90 ${linkHover}`}>

              {l.label}

            </a>

          </li>

        ))}

      </ul>

    );

  };



  return createPortal(

    <div

      aria-hidden={!open}

      className={`fixed inset-0 z-[70] transition-[visibility] duration-500 ${open ? 'visible' : 'invisible'}`}

    >

      {/* blur backdrop */}

      <div

        onClick={onClose}

        className={`absolute inset-0 bg-[#0c1e21]/30 backdrop-blur-sm transition-opacity duration-500 ${

          open ? 'opacity-100' : 'opacity-0'

        }`}

      />



      {/* panel: right se slide-in */}

      <aside

        role="dialog"

        aria-modal="true"

        aria-label="Menu"

        className={`absolute right-0 top-0 h-full w-[min(26rem,92vw)] overflow-y-auto overscroll-contain rounded-l-2xl px-6 pb-10 pt-8 text-white transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] [background:radial-gradient(circle_at_60%_10%,rgba(31,138,136,0.4),transparent_45%),#0c1e21] [scrollbar-color:#2f9a92_transparent] [scrollbar-width:thin] sm:px-7 ${

          open ? 'translate-x-0' : 'translate-x-full'

        }`}

      >

        <div className="flex items-center justify-between">

          <DrawerLogo />

          <button

            type="button"

            onClick={onClose}

            aria-label="Close menu"

            className="flex h-10 w-10 items-center justify-center text-3xl text-white transition-transform duration-300 hover:rotate-90"

          >

            <FiX />

          </button>

        </div>



        <h5 className="mt-8 text-[1.7rem] font-medium leading-tight tracking-tight">Search Now!</h5>

        <form onSubmit={(e) => e.preventDefault()} className="mt-5 flex h-[3.4rem] overflow-hidden rounded-lg bg-white">

          <input

            type="text"

            placeholder="Search here..."

            className="min-w-0 flex-1 bg-transparent px-5 text-base text-[#0c1e21] outline-none placeholder:text-[#0c1e21]/60"

          />

          <button

            type="submit"

            aria-label="Search"

            className="flex w-14 items-center justify-center border-l border-[#0c1e21]/10 text-xl text-[#0c1e21] transition-colors duration-300 hover:text-[#1f8a88]"

          >

            <FiSearch />

          </button>

        </form>



        {/* accordion nav */}

        <ul className="mt-9">

          {groups.map((g) => {

            const isOpen = activeSub === g.key;

            return (

              <li key={g.key} className="border-b border-white/10">

                <button

                  type="button"

                  aria-expanded={isOpen}

                  onClick={() => onToggle(g.key)}

                  className={`flex w-full items-center justify-between py-[1.1rem] text-left text-lg font-semibold ${linkHover} ${

                    isOpen ? 'text-[#3aa59b]' : 'text-white'

                  }`}

                >

                  {g.label}

                  <FiChevronDown className={`text-xl transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />

                </button>



                <div

                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${

                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'

                  }`}

                >

                  <div className="overflow-hidden">{renderBody(g)}</div>

                </div>

              </li>

            );

          })}

          <li>

            <a href="/contact" onClick={onClose} className={`block py-[1.1rem] text-lg font-semibold text-white ${linkHover}`}>

              Contact

            </a>

          </li>

        </ul>



        {/* contact info */}

        <h5 className="mt-10 text-[1.9rem] font-medium leading-tight tracking-tight">Contact Info</h5>

        <dl className="mt-6 space-y-5">

          <div>

            <dt className="text-sm text-[#99a0a0]">Phone</dt>

            <dd className="mt-1 text-lg">

              <a href="tel:8089091313" className={linkHover}>808-909-1313</a>

            </dd>

          </div>

          <div>

            <dt className="text-sm text-[#99a0a0]">Email</dt>

            <dd className="mt-1 text-lg">

              <a href="mailto:info@bexon.com" className={linkHover}>info@bexon.com</a>

            </dd>

          </div>

          <div>

            <dt className="text-sm text-[#99a0a0]">Location</dt>

            <dd className="mt-1 text-lg leading-snug">993 Renner Burg, West Rond, MT 94251-030</dd>

          </div>

        </dl>



        <h5 className="mt-10 text-[1.9rem] font-medium leading-tight tracking-tight">Follow Us</h5>

        <div className="mt-5 flex items-center gap-3">

          {socials.map(({ icon: Icon, href, label }) => (

            <a

              key={label}

              href={href}

              target="_blank"

              rel="noopener noreferrer"

              aria-label={label}

              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2f9a92]"

            >

              <Icon size={15} />

            </a>

          ))}

        </div>

      </aside>

    </div>,

    document.body

  );

};



const HomeNavbar = () => {
  const [sticky, setSticky] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > SHOW_AFTER);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e) => e.key === 'Escape' && setSearchOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen]);

  // drawer: body scroll lock + Esc se band
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  // badi screen par aate hi drawer band
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => e.matches && setMobileOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggleSub = (key) => setMobileSub((p) => (p === key ? null : key));

  const mobileGroups = [
    { key: 'home', label: 'Home', links: homeDemos.filter((d) => d.href).map((d) => ({ label: d.title, href: d.href, img: d.img, tag: d.tag })) },
    { key: 'pages', label: 'Pages', groups: pagesColumns },
    { key: 'services', label: 'Services', links: servicesLinks },
    { key: 'portfolio', label: 'Portfolio', links: portfolioLinks },
    { key: 'blog', label: 'Blog', links: blogLinks },
  ];

  // fixed elements ScrollSmoother ke transformed content ke andar kaam nahi karte -> body me portal se render
  const portalOut = (node) => (typeof document === 'undefined' ? node : createPortal(node, document.body));

  const headerEl = (
        <header
          className={`inset-x-0 z-50 px-4 ${
            sticky ? 'nav-slide-down fixed top-0' : 'absolute top-full pt-4'
          }`}
        >
          <div
            className={`relative flex h-24 items-stretch justify-between px-5 sm:px-8 ${
              sticky
                ? 'rounded-b-2xl bg-white shadow-[0_10px_40px_rgba(12,30,33,0.12)]'
                : 'border-b border-dashed border-[#0c1e21]/15 bg-transparent'
            }`}
          >
            <a href="/" className="flex items-center">
              <img src={logoDark} alt="Bexon Logo" className="h-9 sm:h-11" />
            </a>

    {/* home dropdowns */}


<ul className="hidden pb-0 mb-0 items-stretch gap-9 lg:flex">
  <NavItem label="Home" href="/" active relative={false}>
    <Panel className="inset-x-0">
      <div className="rounded-2xl bg-white p-6 -mt-2 shadow-[0_20px_50px_rgba(12,30,33,0.15)]">
        <div className="grid grid-cols-4 gap-4">
          {homeDemos.map((d) => {
            const cardBody = (
              <div className="group/card bg-white p-2 rounded-md h-70 shadow-sm border border-gray-200 flex flex-col justify-between overflow-hidden">
                <div className="relative overflow-hidden rounded-lg border border-[#0c1e21]/10 bg-[#e9efed]">
                  <img
                    src={d.img}
                    alt={d.title}
                    className="aspect-[3/2] w-full object-cover object-top"
                  />

                  {d.tag && (
                    <span className="absolute right-2 top-2 z-10 rounded-full bg-[#1f8a88] px-2 py-[2px] text-[10px] font-semibold text-white">
                      {d.tag}
                    </span>
                  )}

                  {d.href && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-[#0c1e21]/70 opacity-0 transition-opacity duration-500 ease-out group-hover/card:opacity-100">
                      <span className="group/btn inline-flex items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-sm font-semibold text-[#0c1e21] transition-all duration-500 ease-out translate-y-6 opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100">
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
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0c1e21] text-white transition-transform duration-300 ease-out group-hover/btn:scale-110">
                          <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4 transition-transform duration-300 ease-out group-hover/btn:rotate-45"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                          >
                            <path d="M7 17L17 7M9 7h8v8" />
                          </svg>
                        </span>
                      </span>
                    </div>
                  )}
                </div>

                <h6 className="mb-4 text-center font-medium text-[17px]  text-[#0c1e21]">
                  {d.title}
                </h6>
              </div>
            );

            return d.href ? (
              <a key={d.title} href={d.href} className="block">
                {cardBody}
              </a>
            ) : (
              <div key={d.title} className="cursor-default opacity-80">
                {cardBody}
              </div>
            );
          })}
        </div>
      </div>
    </Panel>
  </NavItem>

               {/* home dropdowns end */}

                   {/*  pages dropdown start  */}

<NavItem label="Pages" href="/about" relative={false}>
  <Panel className="inset-x-0">
    <div className="grid grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_rgba(12,30,33,0.15)] lg:grid-cols-[1fr_1fr_1fr_1.35fr] font-[sans-serif]">
      {pagesColumns.map((col) => (
        <div key={col.title} className="border-b border-[#0c1e21]/10 p-7 lg:border-b-0 lg:border-r">
          <h6 className="text-[19px] font-semibold text-[#0c1e21]">{col.title}</h6>
          <span className="mb-5 mt-2 block h-[3px] w-9 rounded bg-[#0c1e21]/20" />
          <ul className="space-y-4">
            {col.links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="inline-flex items-center text-[18px] text-[black]/70 transition-all duration-300 hover:translate-x-1 hover:text-[#1f8a88]"
                >
                  {l.label}
                  {l.tag && <Tag type={l.tag} />}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="p-4">
        <div className="relative flex h-full min-h-[410px] flex-col justify-between overflow-hidden rounded-xl bg-[#0c1e21] p-7 text-white">
          <div>
            <h3 className="text-7xl font-semibold leading-tight">Modern</h3>
            <p className="mt-1 text-2xl text-white/90">Home Makeover</p>
            <a
              href="tel:8321890640"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1f8a88] px-4 py-1 text-[18px] font-semibold transition-colors duration-300 hover:bg-[#197270]"
            >
              <FiPhoneCall /> +8 (321) 890-640
            </a>
          </div>

          <div className="pointer-events-none relative mt-4 flex justify-end">
            <div className="-mb-10 -mr-10 h-64 w-64 overflow-hidden rounded-full border-[3px] border-[#1f8a88] bg-[#162b2e]">
              <img
                src={serviceAd}
                alt="Modern Home Makeover"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </Panel>
</NavItem>

                       {/*  pages dropdown end  */}


                      {/* services start */}

  <NavItem label="Services" href="/services">
    <ServicesDropdown links={servicesLinks} />
  </NavItem>

                       {/* services end */}


                       {/* portfolio start */}

  <NavItem label="Portfolio" href="/portfolio"  className="text-6xl" >
    <ListDropdown links={portfolioLinks} />
  </NavItem>

                       {/* portfolio end */}

                             {/* blog start */}

  <NavItem label="Blog" href="/blog">
    <ListDropdown links={blogLinks} />
  </NavItem>

                           {/* blog end */}

                        {/* contact start */}

  <NavItem label="Contact" href="/contact" />
</ul>

            {/* contact end */}

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="hidden md:flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl text-[#0c1e21] transition-colors duration-300 hover:bg-[#1f8a88] hover:text-white"
              >
                <FiSearch />
              </button>

              <TalkButton className="hidden md:inline-flex" />

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                aria-haspopup="dialog"
                className="inline-flex h-16 w-16 items-center justify-center rounded-lg bg-[#1f8a88] text-3xl text-white transition-colors duration-300 hover:bg-[#197876] lg:hidden"
              >
                <FiMenu />
              </button>
            </div>

          </div>
        </header>
  );

  return (
    <>
      <style>{`
        @keyframes navSlideDown { from { transform: translateY(-100%); } to { transform: translateY(0); } }
        @media (prefers-reduced-motion: no-preference) { .nav-slide-down { animation: navSlideDown 0.4s ease-out; } }
      `}</style>

      <div className="relative z-50 bg-[#e9efed]">
        <div className="mx-4 flex flex-col items-center justify-center gap-1.5 rounded-b-2xl bg-[#1f8a88] px-5 py-3 text-white sm:px-8 md:flex-row md:justify-between">
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base">
            <img src={badgeIcon} alt="" className="w-7" />
            <span>Recognized for Excellence</span>
            <a href="/contact" className="group flex items-center gap-1 font-semibold">
              <span className="transition-opacity duration-300 group-hover:opacity-70">Join us Now</span>
              <span>&gt;</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 md:gap-x-0">
            <a href="#" className="flex items-center gap-2 transition-opacity hover:opacity-80 md:border-l md:border-white/20 md:px-4">
              <IoLocationOutline className="text-xl" />
              Find a Location!
            </a>
            <a href="tel:8089091313" className="flex items-center gap-2 transition-opacity hover:opacity-80 md:border-l md:border-white/20 md:px-4">
              <FiPhoneCall className="text-lg" />
              808-909-1313
            </a>
            <div className="hidden items-center gap-2 pl-4 lg:flex">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white/40 text-[#1f8a88] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {sticky ? portalOut(headerEl) : headerEl}
      </div>

      <MobileDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        groups={mobileGroups}
        activeSub={mobileSub}
        onToggle={toggleSub}
      />

      {searchOpen && portalOut(
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-[#0c1e21]/70 px-4 pt-32 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
        >
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h5 className="text-xl font-semibold text-[#0c1e21]">Search Now!</h5>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0c1e21]/5 text-xl text-[#0c1e21] hover:bg-[#1f8a88] hover:text-white"
              >
                <FiX />
              </button>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-[#0c1e21]/15 px-5 py-3 focus-within:border-[#1f8a88]">
              <FiSearch className="text-xl text-[#0c1e21]/50" />
              <input
                autoFocus
                type="text"
                placeholder="Search here..."
                className="w-full border-0 bg-transparent p-0 text-lg text-[#0c1e21] outline-none focus:ring-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HomeNavbar;