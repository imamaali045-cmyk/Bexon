
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Demonavbar from './Components/Demo/Demonavbar.jsx'
import Demohero from './Components/Demo/Demohero.jsx'
import Democards from './Components/Demo/Democards.jsx'
import Demofooter from './Components/Demo/Demofooter.jsx'
import Homenavbar from './HomeComponents/Homenavbar.jsx'
import Homehero from './HomeComponents/Homehero.jsx'
import HomeFooter from './HomeComponents/HomeFooter.jsx'
import HomeFeatures from './HomeComponents/HomeFeatures.jsx'
import Hometestimonals from './HomeComponents/Hometestimonals.jsx'
import Hometeam from './HomeComponents/Hometeam.jsx'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { Routes, Route, useLocation } from 'react-router-dom'


gsap.registerPlugin(ScrollTrigger, ScrollSmoother)
const MIN_SHOW_MS = 2200 

const css = `
.tj-preloader {
  position: fixed;
  top: 0;
  inset-inline-start: 0;
  width: 100%;
  height: 100%;
  background-color: #0c1e21;
  z-index: 100000000;
  color: #fdfdf9;
  user-select: none;
  opacity: 1;
}
.tj-preloader.is-hide {
  opacity: 0;
  transition: opacity .5s ease;
}
.tj-preloader.is-loaded { pointer-events: none; }

.tj-preloader .tj-preloader-inner {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tj-preloader .tj-preloader-ball-wrap {
  gap: 10px;
  position: relative;
  display: flex;
  inset-inline-start: 0;
  align-items: center;
  justify-content: center;
  transform: translateX(16px);
}
@media only screen and (min-width: 1025px) {
  .tj-preloader .tj-preloader-ball-wrap { transform: none; }
}

.tj-preloader .tj-preloader-ball-inner-wrap {
  position: absolute;
  width: 10px;
  height: 100%;
  top: 50%;
  inset-inline-start: -16px;
  transform: translate(-100%, -50%);
  z-index: 10000;
}
@media only screen and (min-width: 1025px) {
  .tj-preloader .tj-preloader-ball-inner-wrap { inset-inline-start: -30px; }
}

.tj-preloader .tj-preloader-ball-shadow {
  position: absolute;
  width: 16px;
  height: 4px;
  inset-inline-start: 50%;
  transform: translateX(-50%);
  background-color: #00ffc2;
  bottom: 0;
  border-radius: 50%;
  filter: blur(12px);
  box-shadow: 0 4px 20px 0 #20e7b7;
  transition: 0.7s cubic-bezier(0.77, 0, 0.175, 1);
  animation: tj-shadow-blur 1s linear infinite;
}

.tj-preloader .tj-preloader-ball-inner {
  position: absolute;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #00ffc2;
  animation: tj-bounce-anim 1s linear infinite;
  box-shadow: 0 0 12px 0 #fdfdf9;
  transition: 0.7s cubic-bezier(0.77, 0, 0.175, 1);
}

.tj-preloader.is-loaded .tj-preloader-ball-shadow { display: none; }
.tj-preloader.is-loaded .tj-preloader-ball-inner {
  animation: fadeLeftToRight 0.7s linear forwards;
}

.tj-preloader .tj-preloader-ball {
  position: absolute;
  width: 14px;
  height: 14px;
  bottom: 50%;
  inset-inline-start: 50%;
  transform: translate(-50%, 50%);
  border-radius: 50%;
  background-color: rgba(0, 255, 194, 0.1);
  box-shadow: 0 0 20px 0 #20e7b7;
  filter: blur(10px);
}

.tj-preloader .tj-preloader-text {
  font-size: 20px;
  position: relative;
  letter-spacing: 0;
  transform: translateY(-0.03em);
  transition: 0.3s;
  font-weight: 600;
}
@media (max-width: 991px) {
  .tj-preloader .tj-preloader-text { font-size: 16px; }
}
.tj-preloader.is-loaded .tj-preloader-text {
  opacity: 0;
  visibility: hidden;
}

#tj-weave-anim span {
  position: relative;
  transition: all 0.3s ease;
  display: inline-block;
  animation: tj-weave-anim 1.15s ease infinite;
  transform-origin: 100% 50%;
  transform-style: preserve-3d;
}

@keyframes tj-shadow-blur {
  0%   { filter: blur(12px); transform: translate(-50%) scale(0.6); opacity: 0.4; }
  30%  { filter: blur(2px);  transform: translate(-50%, -0.5rem) scale(1); opacity: 1; }
  to   { filter: blur(12px); transform: translate(-50%) scale(0.6); opacity: 0.4; }
}

/* exit: ball left bhaagti hai, wapas aati hai, phir right mein bada blur hokar fade */
@keyframes fadeLeftToRight {
  0%   { filter: blur(0); transform: translate(0) scale(1); opacity: 1; }
  30%  { filter: blur(0); transform: translate(-3000%, 0) scale(1); opacity: 1; }
  40%  { filter: blur(0); transform: translate(-2000%, 0) scale(1); opacity: 1; }
  60%  { filter: blur(0); transform: translate(-0%, 0) scale(1); opacity: 1; }
  to   { filter: blur(12px); transform: translate(1000%, 0) scale(7); opacity: 0.4; }
}

@keyframes tj-bounce-anim {
  0%   { transform: translateY(calc(-50% - 1rem)) scaleX(1.4); }
  3%   { transform: translateY(calc(-50% - 0.95rem)) scale(1.1, 1.05); }
  5%   { transform: translateY(calc(-50% - 0.9rem)) scale(1.2, 1.1); }
  8%   { transform: translateY(calc(-50% - 0.8rem)) scale(0.98, 1.15); }
  12%  { transform: translateY(calc(-50% - 0.7rem)) scale(0.95, 1.2); }
  16%  { transform: translateY(calc(-50% - 0.5rem)) scale(0.92, 1.25); }
  20%  { transform: translateY(calc(-50% - 0.2rem)) scale(0.9, 1.4); }
  24%  { transform: translateY(calc(-50% + 0.4rem)) scale(0.9, 1.7); }
  26%  { transform: translateY(calc(-50% + 0.8rem)) scale(0.9, 1.4); }
  28%  { transform: translateY(calc(-50% + 0.95rem)) scale(1.2, 0.7); }
  30%  { transform: translateY(calc(-50% + 1rem)) scale(1.5, 0.3); }
  32%  { transform: translateY(calc(-50% + 0.8rem)) scale(1.4, 0.4); }
  36%  { transform: translateY(calc(-50% + 0.5rem)) scale(1.2, 0.8); }
  42%  { transform: translateY(calc(-50% + 0.2rem)) scaleY(1.2); }
  48%  { transform: translateY(calc(-50% - 0.2rem)) scale(0.9, 1.4); }
  54%  { transform: translateY(calc(-50% - 0.3rem)) scale(0.92, 1.3); }
  62%  { transform: translateY(calc(-50% - 0.5rem)) scale(0.95, 1.2); }
  68%  { transform: translateY(calc(-50% - 0.6rem)) scale(0.97, 1.15); }
  75%  { transform: translateY(calc(-50% - 0.7rem)) scale(0.98, 1.1); }
  80%  { transform: translateY(calc(-50% - 0.8rem)) scale(0.99, 1.08); }
  85%  { transform: translateY(calc(-50% - 0.9rem)) scaleY(1.05); }
  90%  { transform: translateY(calc(-50% - 0.95rem)) scale(1.2, 1.03); }
  95%  { transform: translateY(calc(-50% - 0.98rem)) scale(1.1, 1.01); }
  to   { transform: translateY(calc(-50% - 1rem)) scaleX(1.4); }
}

@keyframes tj-weave-anim {
  0%   { transform: translate3D(0, 0, 0) scale(1) rotateY(0); }
  12%  { transform: translate3D(2px, -2px, 2px) scale(1.16) rotateY(6deg); }
  24%  { transform: translate3D(0, 0, 0) scale(1) rotateY(0); }
  36%  { transform: translate3D(0, 0, 0) scale(1); }
  100% { transform: scale(1); }
}

@keyframes pl-page-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}
.pl-page { animation: pl-page-in .5s ease both; }

@media (prefers-reduced-motion: reduce) {
  .tj-preloader-ball-inner, .tj-preloader-ball-shadow, #tj-weave-anim span { animation: none !important; }
}
`

const letters = 'Loading...'.split('')

const Loader = ({ phase }) => {
  const cls = [
    'tj-preloader',
    phase === 'loading' ? 'is-loading' : 'is-loaded',
    phase === 'hide' ? 'is-hide' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={cls} role="status" aria-label="Loading">
      <div className="tj-preloader-inner">
        <div className="tj-preloader-ball-wrap">
          <div className="tj-preloader-ball-inner-wrap">
            <div className="tj-preloader-ball-inner">
              <div className="tj-preloader-ball"></div>
            </div>
            <div className="tj-preloader-ball-shadow"></div>
          </div>

          <div id="tj-weave-anim" className="tj-preloader-text">
            {letters.map((ch, i) => (
              <span key={i} style={{ animationDelay: `${i * 0.05}s` }}>
                {ch}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}



//pages ////
const MainDemoPage = () => (
  <>
    <Demonavbar />
    <div id="smooth-wrapper">
      <div id="smooth-content" className="pl-page">
        <Demohero />
        <Democards />
        <Demofooter />
      </div>
    </div>
  </>
)

// ScrollSmoother ko #smooth-wrapper + #smooth-content chahiye (demo page me bhi yahi hain).
// Navbar content ke ANDAR hai: uska sticky header aur search modal Homenavbar me portal se bahar nikal diye hain.
const SingleHomePage = () => (
  <div id="smooth-wrapper" className="single-home-page">
    <div id="smooth-content">
      <Homenavbar />
      <Homehero />
      <HomeFeatures />
      <Hometestimonals />
      <Hometeam />
      <HomeFooter />
    </div>
  </div>
)

const App = () => {
  const [phase, setPhase] = useState('loading')
  const { pathname } = useLocation()
  const prevPath = useRef(pathname)
  const [loadKey, setLoadKey] = useState(0)

  
  useLayoutEffect(() => {
    if (prevPath.current === pathname) return
    prevPath.current = pathname
    sessionStorage.setItem('scrollY', '0')
    window.scrollTo(0, 0)
    setPhase('loading')
    setLoadKey((k) => k + 1)
  }, [pathname])


  useEffect(() => {
    const start = Date.now()
    let timer

    const finish = () => {
      const wait = Math.max(0, MIN_SHOW_MS - (Date.now() - start))
      timer = setTimeout(() => setPhase('loaded'), wait)
    }

    if (document.readyState === 'complete') finish()
    else window.addEventListener('load', finish)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('load', finish)
    }
  }, [loadKey])

  useEffect(() => {
    if (phase === 'loaded') {
      const t = setTimeout(() => setPhase('hide'), 700)
      return () => clearTimeout(t)
    }
    if (phase === 'hide') {
      const t = setTimeout(() => setPhase('done'), 500)
      return () => clearTimeout(t)
    }
  }, [phase])

  useEffect(() => {
    document.body.style.overflow = phase === 'done' ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [phase])

  const showPage = phase === 'hide' || phase === 'done'

  
  useEffect(() => {
    if (phase !== 'done') return

    const wrapper = document.querySelector('#smooth-wrapper')
    const content = document.querySelector('#smooth-content')
    if (!wrapper || !content) return

    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.5,
      effects: true,
      smoothTouch: 0.1,
      ignoreMobileResize: true,
    })

    return () => smoother.kill()
  }, [phase, pathname])

  // reload par scroll position 
  useEffect(() => {
    if (!showPage) return

    const y = Number(sessionStorage.getItem('scrollY')) || 0
    window.scrollTo(0, y)
    const t = setTimeout(() => window.scrollTo(0, y), 300)

    const save = () => sessionStorage.setItem('scrollY', window.scrollY)
    window.addEventListener('pagehide', save)

    return () => {
      clearTimeout(t)
      window.removeEventListener('pagehide', save)
    }
  }, [showPage])

  return (
    <>
      <style>{css}</style>

      {showPage && (
        <Routes>
          <Route path="/" element={<MainDemoPage />} />
          <Route path="/home-page" element={<SingleHomePage />} />
          <Route path="*" element={<MainDemoPage />} />
        </Routes>
      )}

      {phase !== 'done' && <Loader phase={phase} />}
    </>
  )
}

export default App;