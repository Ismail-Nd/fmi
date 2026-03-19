import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Logo from './assets/FMI.png';
import IsmaelImg from './assets/Ismael.jpg';
import PatricImg from './assets/Patric.jpg';
import NoellaImg from './assets/Noella.jpg';
import BrunoImg from './assets/Bruno.jpg';
import NorreenImg from './assets/Norren.jpeg';

import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Activity,
  Eye,
  Network,
  Flame,
  CornerDownRight,
  Globe2,
  LogOut,
  Sun,
  Moon
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// ----------------------------------------------------------------------
// 1. NOISE OVERLAY COMPONENT
// ----------------------------------------------------------------------
const NoiseOverlay = ({ isDark }) => (
  <svg className={`pointer-events-none fixed inset-0 z-[100] h-full w-full mix-blend-overlay ${isDark ? 'opacity-[0.04]' : 'opacity-[0.02]'}`}>
    <filter id="noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
    </filter>
    <rect width="100%" height="100%" filter="url(#noise)" />
  </svg>
);

// ----------------------------------------------------------------------
// 1b. JOIN MODAL COMPONENT
// ----------------------------------------------------------------------
const JoinModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = (e) => { e.preventDefault(); setIsOpen(true); };
    window.addEventListener('open-join-modal', handleOpen);
    return () => window.removeEventListener('open-join-modal', handleOpen);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm" onClick={() => setIsOpen(false)}></div>
      <div className="relative w-full max-w-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
        <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 z-10 transition-colors">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
        <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-2">Join the Frontier</h3>
        <p className="text-zinc-500 dark:text-zinc-400 mb-6 font-light">Tell us how you want to contribute to the Nyamirambo Creative Youth Hub.</p>
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsOpen(false); }}>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Name</label>
            <input type="text" required className="w-full bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-zinc-900 dark:text-zinc-50 outline-none focus:border-emerald-500 transition-colors" placeholder="Your Name" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Email</label>
            <input type="email" required className="w-full bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-zinc-900 dark:text-zinc-50 outline-none focus:border-emerald-500 transition-colors" placeholder="your@email.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">How can you help?</label>
            <textarea required className="w-full bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-zinc-900 dark:text-zinc-50 outline-none focus:border-emerald-500 transition-colors min-h-[100px]" placeholder="I want to mentor youth..."></textarea>
          </div>
          <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-bold py-3 rounded-xl uppercase tracking-widest text-sm transition-colors mt-2">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// 2. NAVBAR COMPONENT
// ----------------------------------------------------------------------
const Navbar = ({ isDark, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-6 left-1/2 z-50 -translate-x-1/2 transition-all duration-500 ${scrolled
      ? 'w-[90%] md:w-[700px] rounded-full bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 py-4 px-8 shadow-2xl'
      : 'w-[95%] md:w-full max-w-[1400px] py-6 px-4 md:px-8 bg-transparent border-transparent'
      }`}>
      <div className="flex items-center justify-between w-full text-xs md:text-sm font-medium tracking-wide uppercase text-zinc-600 dark:text-zinc-300">
        <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-50">
          <img src={Logo} alt="FMI Logo" className="h-6 w-auto object-contain" />
          <span className="hidden md:block font-bold tracking-widest">FMI</span>
        </div>
        <div className="flex gap-4 md:gap-8">
          <a href="#challenge" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">The Challenge</a>
          <a href="#insights" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">Field Insights</a>
          <a href="#framework" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">Framework</a>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-8 h-8 flex items-center justify-center rounded-full text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors duration-200"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button onClick={() => window.dispatchEvent(new Event('open-join-modal'))} className="text-zinc-900 dark:text-zinc-50 flex items-center gap-2 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer transition-colors">
            <span>Join</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
};

// ----------------------------------------------------------------------
// 3. HERO SECTION
// Hero always stays dark (photo with dark overlays — text must remain light)
// ----------------------------------------------------------------------
const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".hero-text", {
        y: 40,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.5
      });

      gsap.to(".hero-bg", {
        scale: 1.05,
        duration: 20,
        ease: "none",
        repeat: -1,
        yoyo: true
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-[100dvh] w-full flex items-end pb-20 md:pb-32 px-4 md:px-12 overflow-hidden bg-zinc-950">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          src="/youth-art.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="hero-bg w-full h-full object-cover object-center opacity-60 grayscale-[30%]"
        ></video>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent"></div>
        <div className="absolute inset-0 bg-zinc-950/30"></div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto w-full">
        <div className="max-w-4xl">
          <p className="hero-text text-zinc-400 font-medium tracking-widest uppercase mb-6 text-sm md:text-base flex items-center gap-3">
            <span className="w-8 h-[1px] bg-zinc-400"></span>
            Documentary Archive 001
          </p>
          <h1 className="hero-text text-5xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-zinc-50 leading-[0.9]">
            Nyamirambo is <br className="hidden md:block" />not a problem.
          </h1>
          <h2 className="hero-text text-4xl md:text-7xl lg:text-8xl font-serif italic text-zinc-400 mt-2 md:mt-4 leading-tight">
            It is a frontier.
          </h2>
          <p className="hero-text mt-8 text-lg md:text-2xl text-zinc-300 max-w-2xl font-light leading-relaxed">
            Integrating systems thinking, research evidence, and strategic positioning around urbanization and creative industries in Kigali.
          </p>
          <div className="hero-text mt-12 flex items-center gap-6">
            <button onClick={() => window.dispatchEvent(new Event('open-join-modal'))} className="group flex items-center justify-center gap-3 bg-zinc-50 text-zinc-950 px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-emerald-400 transition-colors duration-300">
              Join the Frontier
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 animate-bounce text-zinc-500">
        <ChevronDown className="w-6 h-6" />
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 3b. MISSION STATEMENT
// ----------------------------------------------------------------------
const MissionStatement = () => {
  return (
    <section className="py-20 md:py-32 bg-emerald-900 dark:bg-emerald-950 text-emerald-50 relative overflow-hidden flex flex-col items-center justify-center text-center">
      <div className="absolute inset-0 bg-zinc-950/60 dark:bg-zinc-950/80"></div>
      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-12">
        <h3 className="text-emerald-400 font-mono text-sm uppercase tracking-widest mb-6 flex items-center justify-center gap-2">
          <Globe2 className="w-4 h-4" /> Mission Statement
        </h3>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-tight font-serif italic mb-8">
          "To facilitate the transformation of young people's talents into opportunities while maintaining their connection to the local neighborhood."
        </h2>
        <p className="text-lg md:text-xl text-zinc-300 font-light max-w-3xl mx-auto">
          We believe that by providing access to the internet, basic tools, and structured mentorship, we can build a thriving, sustainable creative economy right in the heart of Nyamirambo.
        </p>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 4. THE GRAND CHALLENGE
// ----------------------------------------------------------------------
const GrandChallenge = () => {
  const sectionRef = useRef(null);
  const [stats, setStats] = useState({ informal: 0, youth: 0 });

  useEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top center",
        onEnter: () => {
          gsap.to({ informal: 0, youth: 0 }, {
            informal: 60,
            youth: 20,
            duration: 2.5,
            ease: "power2.out",
            onUpdate: function () {
              setStats({
                informal: Math.floor(this.targets()[0].informal),
                youth: Math.floor(this.targets()[0].youth)
              });
            }
          });
        }
      });

      gsap.from(".challenge-text", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        y: 30, opacity: 0, duration: 1, stagger: 0.2
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="challenge" ref={sectionRef} className="py-24 md:py-40 px-4 md:px-12 bg-white dark:bg-zinc-950">
      <div className="max-w-[1400px] mx-auto bg-zinc-100/30 dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-20 overflow-hidden relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start relative z-10">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <h3 className="challenge-text bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-3 py-1 rounded-full font-mono text-xs uppercase tracking-widest">
                Problem Statement
              </h3>
              <h3 className="challenge-text text-emerald-600 dark:text-emerald-400 font-mono text-sm uppercase tracking-widest flex items-center gap-2">
                <Activity className="w-4 h-4" /> The Grand Challenge
              </h3>
            </div>

            <h2 className="challenge-text text-4xl md:text-6xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50 leading-[1.1] mb-12">
              Urbanization in Nyamirambo
            </h2>

            <div className="challenge-text grid grid-cols-2 gap-8 mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-12">
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl md:text-7xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50 leading-none">{stats.informal}</span>
                  <span className="text-2xl md:text-4xl font-serif italic text-emerald-600 dark:text-emerald-400">%+</span>
                </div>
                <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 mt-3 font-medium uppercase tracking-wider">
                  Urban jobs in Kigali are informal
                </p>
                <p className="text-xs text-zinc-400 dark:text-zinc-600 mt-1 font-mono">Source: City of Kigali, 2021</p>
              </div>

              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl md:text-7xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50 leading-none">17-{stats.youth}</span>
                  <span className="text-2xl md:text-4xl font-serif italic text-emerald-600 dark:text-emerald-400">%</span>
                </div>
                <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 mt-3 font-medium uppercase tracking-wider">
                  Youth Unemployment Rate
                </p>
                <p className="text-xs text-zinc-400 dark:text-zinc-600 mt-1 font-mono">Source: NISR</p>
              </div>
            </div>

          </div>
          <div className="challenge-text lg:border-l lg:border-zinc-200 dark:lg:border-zinc-800 lg:pl-12 h-full flex flex-col justify-center">
            <p className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-300 leading-relaxed font-light">
              Rapid urban growth in Nyamirambo, Nyarugenge District, Kigali, has intensified youth unemployment, informal labor expansion, overcrowding, and limited structured economic pathways for young creatives aged 16–30.
            </p>
            <div className="mt-8 p-6 bg-zinc-100/80 dark:bg-zinc-900/80 border border-red-300/30 dark:border-red-900/30 rounded-2xl">
              <p className="text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed font-serif italic">
                "Urbanization without structured opportunity results in economic stagnation, increased vulnerability, and social instability. Between 2024–2026, these pressures are expected to intensify unless systemic solutions are implemented."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 4b. THE GRAND OPPORTUNITY
// ----------------------------------------------------------------------
const GrandOpportunity = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".opportunity-card", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        y: 40, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out"
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-4 md:px-12 bg-white dark:bg-zinc-950">
      <div className="max-w-[1400px] mx-auto">
        <header className="mb-16 md:mb-24 flex flex-col items-center text-center">
          <div className="flex items-center gap-4 mb-4">
            <h3 className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full font-mono text-xs uppercase tracking-widest">
              The Solution
            </h3>
            <h3 className="text-emerald-600 dark:text-emerald-400 font-mono text-sm uppercase tracking-widest flex items-center justify-center gap-2">
              <Globe2 className="w-4 h-4" /> The Grand Opportunity
            </h3>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50 max-w-4xl">
            Nyamirambo Creative Youth Hub
          </h2>
          <p className="text-xl md:text-2xl text-zinc-500 dark:text-zinc-400 font-light mt-6 max-w-3xl">
            A digital platform and creative space where youth can focus on the arts, gain access to essential tools, and receive mentorship. By harnessing Nyamirambo's rich traditions in music, fashion, murals, and design, we build a reliable economic engine.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <div className="opportunity-card bg-emerald-50/20 dark:bg-emerald-950/20 border border-emerald-200/30 dark:border-emerald-900/30 rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full bg-emerald-100/50 dark:bg-emerald-900/50 flex items-center justify-center mb-6">
                <Network className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h4 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 mb-4">Economic Engine</h4>
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
                The creative sector makes important contributions to the global economy and helps create millions of jobs for young people around the world.
              </p>
            </div>
          </div>

          <div className="opportunity-card bg-zinc-100/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center mb-6">
                <Activity className="w-6 h-6 text-zinc-600 dark:text-zinc-300" />
              </div>
              <h4 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 mb-4">Policy Alignment</h4>
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
                These goals strongly support national plans like Vision 2050 and NST2 by emphasizing the importance of creative work.
              </p>
            </div>
          </div>

          <div className="opportunity-card bg-zinc-100/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 flex flex-col justify-between lg:col-span-1 md:col-span-2">
            <div>
              <div className="w-12 h-12 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center mb-6">
                <ChevronDown className="w-6 h-6 text-zinc-600 dark:text-zinc-300" />
              </div>
              <h4 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 mb-4">Strategic Goals</h4>
              <ul className="text-zinc-500 dark:text-zinc-400 space-y-3 font-light">
                <li className="flex gap-3"><span className="text-emerald-600 dark:text-emerald-400">→</span> Lower youth unemployment</li>
                <li className="flex gap-3"><span className="text-emerald-600 dark:text-emerald-400">→</span> Support structured creative work</li>
                <li className="flex gap-3"><span className="text-emerald-600 dark:text-emerald-400">→</span> Promote fair urban growth</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="opportunity-card max-w-4xl mx-auto bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden mb-16">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-600 dark:via-emerald-400 to-transparent"></div>
          <h3 className="text-emerald-600 dark:text-emerald-400 font-mono text-sm uppercase tracking-widest mb-6">Key Question</h3>
          <p className="text-2xl md:text-3xl text-zinc-700 dark:text-zinc-200 font-medium leading-snug">
            "How can arts, design, and culture work as reliable motors for inclusive urban growth over the next five years?"
          </p>
        </div>

        <div className="opportunity-card">
          <div className="w-full relative h-[400px] md:h-[600px] rounded-[2rem] overflow-hidden border border-zinc-200 dark:border-zinc-800 group">
            <img
              src="/youth-mentoring.png"
              alt="Youth Mentoring in Nyamirambo"
              className="w-full h-full object-cover grayscale-[20%] transition-transform duration-1000 group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent flex flex-col justify-end p-8 md:p-12">
              <h3 className="text-3xl md:text-5xl font-bold text-zinc-50 mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Creative Nyamirambo</h3>
              <p className="text-lg text-emerald-400 font-mono uppercase tracking-widest text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">Arts & Cultural Capital</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 4c. PROTOTYPE
// ----------------------------------------------------------------------
const Prototype = () => {
  return (
    <section className="py-24 px-4 md:px-12 bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-[1400px] mx-auto">
        <header className="mb-16 flex flex-col items-center text-center">
          <h3 className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full font-mono text-xs uppercase tracking-widest inline-block mb-4">
            The Prototype
          </h3>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50 mb-4 max-w-3xl">
            Low-Fidelity Platform Wireframe
          </h2>
          <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
            A dual view of the Nyamirambo Creative Youth Hub. The theoretical model and the digital interface built to connect mentors and manage portfolios.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mx-auto max-w-[1400px]">
          {/* Left: Bar Sheet / Stats Sheet */}
          <div className="relative rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-xl overflow-hidden p-8 md:p-12 flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-bl-full blur-[20px]"></div>
            <div>
              <h4 className="font-mono text-emerald-600 dark:text-emerald-400 text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
                <Activity className="w-4 h-4"/> Nyamirambo Fact Sheet
              </h4>
              <h3 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-8">Creative Hub Metrics</h3>
              
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between text-sm text-zinc-500 dark:text-zinc-400 mb-2">
                    <span>Target Engagement</span>
                    <span className="font-bold text-zinc-900 dark:text-zinc-50">85%</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[85%] rounded-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm text-zinc-500 dark:text-zinc-400 mb-2">
                    <span>Mentorship Alignment</span>
                    <span className="font-bold text-zinc-900 dark:text-zinc-50">70%</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 w-[70%] rounded-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm text-zinc-500 dark:text-zinc-400 mb-2">
                    <span>Resource Utilization</span>
                    <span className="font-bold text-zinc-900 dark:text-zinc-50">92%</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600 w-[92%] rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 p-6 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 text-sm text-zinc-500 dark:text-zinc-400 font-serif italic border-l-4 border-l-emerald-500">
              "This financial and impact model projects the long-term sustainability of the platform."
            </div>
          </div>

          {/* Right: Platform UI */}
          <div className="relative rounded-3xl bg-zinc-800 border border-zinc-700 shadow-2xl overflow-hidden aspect-square md:aspect-video lg:aspect-auto flex flex-col transition-transform hover:scale-[1.01] duration-500 group">
            <iframe 
               src="/dashboard" 
               className="w-full h-full border-0 absolute inset-0 bg-zinc-50 dark:bg-zinc-950" 
               title="Interactive Dashboard Prototype"
            ></iframe>
            
            <a href="/dashboard" target="_blank" rel="noopener noreferrer" className="absolute bottom-6 right-6 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 px-6 py-3 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-emerald-500 dark:hover:bg-emerald-500 hover:text-white transition-all shadow-2xl translate-y-20 group-hover:translate-y-0 duration-300 flex items-center gap-2 z-10 hidden md:flex">
              Open App Fullscreen ↗
            </a>
            
            {/* Mobile tap overlay to prevent getting trapped in iframe scroll */}
            <div className="absolute inset-0 bg-transparent z-0 hidden md:block pointer-events-none"></div>
            <a href="/dashboard" target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-0 bg-transparent md:hidden block"></a>
          </div>
        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 5. FIELD INSIGHTS
// ----------------------------------------------------------------------
const FieldInsights = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.insight-card');
      cards.forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: { trigger: card, start: "top 85%" },
          y: 50, opacity: 0, duration: 1, ease: "power3.out"
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="insights" ref={containerRef} className="py-24 px-4 md:px-12 bg-white dark:bg-zinc-950">
      <div className="max-w-[1400px] mx-auto">
        <header className="mb-20">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50">E-Lab Field Insights</h2>
          <p className="text-xl text-zinc-500 dark:text-zinc-400 font-serif italic mt-4">Three structural truths documented on the ground.</p>
        </header>

        <div className="space-y-12">

          {/* Module 1 */}
          <div className="insight-card group bg-zinc-100/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] overflow-hidden flex flex-col md:flex-row">
            <div className="w-full md:w-2/5 h-[300px] md:h-auto relative overflow-hidden">
              <img src="/nyamirambo-community08.jpg" alt="Observation" className="absolute w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105 group-hover:grayscale-0" />
            </div>
            <div className="w-full md:w-3/5 p-8 md:p-16 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-emerald-600 dark:text-emerald-400 mb-6 font-mono text-sm">
                <Eye className="w-4 h-4" /> <span>Insight 01 // Observation</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-6">
                Problems Are Systemic, Not Personal.
              </h3>
              <p className="text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Our ethnographic immersion revealed a critical misdiagnosis: individual failure is often a structural flaw in disguise. When brilliant youth struggle to navigate the urban economy, it is the ecosystem, not their ambition, that is broken.
              </p>
            </div>
          </div>

          {/* Module 2 */}
          <div className="insight-card group bg-zinc-100/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] overflow-hidden flex flex-col md:flex-row-reverse">
            <div className="w-full md:w-2/5 p-8 flex items-center justify-center bg-zinc-100/80 dark:bg-zinc-900/80 relative">
              {/* Animated Diagram */}
              <div className="flex flex-col items-center gap-4 w-full max-w-xs relative z-10">
                <div className="w-full text-center border border-zinc-200 dark:border-zinc-700 bg-zinc-200 dark:bg-zinc-800 py-3 rounded-lg text-sm font-medium text-zinc-600 dark:text-zinc-300">Community</div>
                <ChevronDown className="w-5 h-5 text-emerald-600 dark:text-emerald-400 animate-pulse" />
                <div className="w-full text-center border border-zinc-200 dark:border-zinc-700 bg-zinc-200 dark:bg-zinc-800 py-3 rounded-lg text-sm font-medium text-zinc-600 dark:text-zinc-300">Institutions</div>
                <ChevronDown className="w-5 h-5 text-emerald-600 dark:text-emerald-400 animate-pulse" />
                <div className="w-full text-center border border-zinc-200 dark:border-zinc-700 bg-zinc-200 dark:bg-zinc-800 py-3 rounded-lg text-sm font-medium text-zinc-600 dark:text-zinc-300">Informal Economy</div>
                <ChevronDown className="w-5 h-5 text-emerald-600 dark:text-emerald-400 animate-pulse" />
                <div className="w-full text-center border border-emerald-500/30 bg-emerald-50/30 dark:bg-emerald-950/30 py-4 rounded-lg text-base font-bold text-emerald-600 dark:text-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.1)]">Youth Potential</div>
              </div>
            </div>
            <div className="w-full md:w-3/5 p-8 md:p-16 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-emerald-600 dark:text-emerald-400 mb-6 font-mono text-sm">
                <Network className="w-4 h-4" /> <span>Insight 02 // Systems Analysis</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-6">
                Stories Shape Systems.
              </h3>
              <p className="text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed">
                The prevailing narrative dictates policy. By altering the story of Nyamirambo from "vulnerable" to "frontier", we fundamentally change the framework of intervention. Narrative is not just marketing; it is the blueprint for systemic design.
              </p>
            </div>
          </div>

          {/* Module 3 */}
          <div className="insight-card group bg-zinc-100/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] overflow-hidden flex flex-col md:flex-row">
            <div className="w-full md:w-2/5 h-[300px] md:h-auto relative overflow-hidden">
              <img src="/nyamirambo-insight3.png" alt="Action" className="absolute w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105 group-hover:grayscale-0" />
              <div className="absolute inset-0 bg-emerald-950/20 mix-blend-multiply"></div>
            </div>
            <div className="w-full md:w-3/5 p-8 md:p-16 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-emerald-600 dark:text-emerald-400 mb-6 font-mono text-sm">
                <Flame className="w-4 h-4" /> <span>Insight 03 // Turning Point</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-6">
                Research Without Action Is Incomplete.
              </h3>
              <p className="text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed">
                Observation is no longer enough. Data without application is an academic luxury. Real-world insights demand structural, tangible disruption. We document to understand, but we research to build.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 6. PHILOSOPHY
// ----------------------------------------------------------------------
const Philosophy = () => {
  const textRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const words = gsap.utils.toArray('.phil-word');
      gsap.from(words, {
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 70%",
          end: "bottom 60%",
          scrub: 1
        },
        opacity: 0.1,
        y: 20,
        stagger: 0.1
      });
    }, textRef);
    return () => ctx.revert();
  }, []);

  const renderWords = (text) => {
    return text.split(' ').map((word, i) => (
      <span key={i} className="phil-word inline-block mr-3 md:mr-5 mb-2">{word}</span>
    ));
  };

  return (
    <section className="py-32 md:py-48 px-4 md:px-12 bg-white dark:bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
      <div className="max-w-[1200px] mx-auto" ref={textRef}>
        <p className="text-xl md:text-3xl text-zinc-400 dark:text-zinc-500 font-medium mb-12 tracking-wide uppercase text-center">
          The Think Tank Manifesto
        </p>
        <div className="text-3xl md:text-6xl font-bold tracking-tighter text-zinc-600 dark:text-zinc-300 leading-tight">
          <div className="mb-12">
            <span className="block text-zinc-400 dark:text-zinc-600 mb-4 text-xl md:text-2xl font-normal tracking-normal uppercase">Most urban narratives focus on:</span>
            {renderWords("Deficits. Problems. Poverty.")}
          </div>
          <div>
            <span className="block text-emerald-600 dark:text-emerald-400 mb-4 text-xl md:text-2xl font-normal tracking-normal uppercase">We focus on:</span>
            <div className="font-serif italic text-5xl md:text-8xl text-zinc-900 dark:text-zinc-50">
              {renderWords("Potential. Systems. Opportunity.")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 7. PROTOCOL (Sticky Stacking Framework)
// ----------------------------------------------------------------------
const Protocol = () => {
  const protocolData = [
    {
      step: "01",
      title: "Observe",
      desc: "Ethnographic attention. Field immersion. We step out of the boardroom and into the street, treating lived experience as the highest form of data.",
      svg: (
        <svg viewBox="0 0 100 100" className="w-32 h-32 md:w-48 md:h-48 opacity-50 animate-spin-slow">
          <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
          <rect x="25" y="25" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="1" className="origin-center rotate-45" />
        </svg>
      )
    },
    {
      step: "02",
      title: "Analyze",
      desc: "Systems thinking. Data and lived experience combined. We map the unseen architectures that govern opportunity, identifying the friction points.",
      svg: (
        <svg viewBox="0 0 100 100" className="w-32 h-32 md:w-48 md:h-48 opacity-50">
          <path d="M10,50 Q25,10 50,50 T90,50" fill="none" stroke="currentColor" strokeWidth="1" className="animate-pulse" />
          <path d="M10,50 Q25,90 50,50 T90,50" fill="none" stroke="currentColor" strokeWidth="1" className="animate-pulse delay-75" />
        </svg>
      )
    },
    {
      step: "03",
      title: "Design",
      desc: "Strategic interventions rooted in community context. Bold, youth-led disruption disguised as pragmatic policy frameworks.",
      svg: (
        <svg viewBox="0 0 100 100" className="w-32 h-32 md:w-48 md:h-48 opacity-50">
          <polygon points="50,10 90,90 10,90" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="50" cy="50" r="15" fill="currentColor" className="animate-ping opacity-20" />
        </svg>
      )
    }
  ];

  return (
    <section id="framework" className="relative bg-white dark:bg-zinc-950 pb-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-12">
        <header className="py-24 text-center">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50">Our Research Framework</h2>
          <p className="text-xl text-zinc-500 dark:text-zinc-400 mt-4">The operational protocol of Frontier Minds.</p>
        </header>

        <div className="relative">
          {protocolData.map((item, index) => (
            <div
              key={index}
              className="sticky top-24 md:top-32 h-[70vh] md:h-[60vh] w-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] md:rounded-[3rem] mb-8 overflow-hidden flex flex-col md:flex-row shadow-2xl shadow-black/10 dark:shadow-black/50"
              style={{ zIndex: index + 1, top: `calc(10vh + ${index * 40}px)` }}
            >
              <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center h-full relative z-10">
                <span className="text-emerald-600 dark:text-emerald-400 font-mono text-xl md:text-2xl mb-4 block">{item.step}</span>
                <h3 className="text-4xl md:text-7xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50 mb-6">{item.title}</h3>
                <p className="text-lg md:text-2xl text-zinc-500 dark:text-zinc-400 font-light leading-relaxed max-w-lg">
                  {item.desc}
                </p>
              </div>
              <div className="w-full md:w-1/2 flex items-center justify-center bg-zinc-100/50 dark:bg-zinc-950/50 border-t md:border-t-0 md:border-l border-zinc-200 dark:border-zinc-800 h-full text-emerald-600/80 dark:text-emerald-400/80">
                {item.svg}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 8. MEMBERS
// Photo overlays stay dark — text inside cards remains light for readability
// ----------------------------------------------------------------------
const Members = () => {
  const members = [
    { name: "Ismael Ndagijimana", role: "Project Manager", description: "A visionary leader with a passion for innovation. Founder and CEO of Makria Labs and Makria agency - Building digital solutions for communities and businesses.", img: IsmaelImg },
    { name: "Norren Massawe", role: "Research Lead", description: "Interested in leadership and public speaking. She is excellent at communication and presentation.", img: NorreenImg },
    { name: "Patric Kayonga", role: "Creative Lead", description: "He runs a business providing car rental services to tourists and locals in Rwanda called KC Rides & Tours.", img: PatricImg },
    { name: "Noella Rwirangira", role: "Community Lead", description: "Skilled makeup artist with a Bachelor's degree in International Business and Trade.", img: NoellaImg },
    { name: "Kami Bruno Nixon", role: "Tech Lead", description: "Studied Software Engineering and is highly skilled in programming and web development.", img: BrunoImg }
  ];

  return (
    <section className="py-24 px-4 md:px-12 bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-900">
      <div className="max-w-[1400px] mx-auto">
        <header className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50">The Minds Behind the Initiative</h2>
          <p className="text-lg text-zinc-400 dark:text-zinc-500 mt-2 font-mono uppercase tracking-widest text-sm">Collective intelligence over individual promotion.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          {members.map((member, i) => (
            <div key={i} className="group relative rounded-[2rem] overflow-hidden bg-zinc-200 dark:bg-zinc-900 aspect-[3/4] border-1 border-emerald-200 dark:border-emerald-900 cursor-pointer">
              <img src={member.img} alt={member.name} className="absolute inset-0 w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 opacity-70 group-hover:opacity-100" />
              {/* Photo gradient overlay — always dark for readability over photo */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity"></div>

              <div className="absolute inset-0 p-6 flex flex-col justify-end transition-transform duration-500 group-hover:-translate-y-4">
                <h4 className="text-2xl font-bold text-zinc-50">{member.name}</h4>
                <p className="text-emerald-400 font-mono text-xs uppercase tracking-widest mt-1 mb-4">{member.role}</p>
                <div className="h-0 overflow-hidden opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500">
                  <p className="text-sm text-zinc-300 font-light border-l-2 border-emerald-400 pl-3 leading-relaxed">{member.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 8b. SIX CHALLENGES OF E-LAB (Roadmap)
// ----------------------------------------------------------------------
const SixChallenges = () => {
  const containerRef = useRef(null);

  const challenges = [
    { title: "Challenge 01: Introduction", type: "video", url: "https://www.youtube.com/embed/d4jGANsXPKg" },
    { title: "Challenge 02: Discover Africa", type: "video", url: "https://www.youtube.com/embed/HOkx8iYtRZU" },
    { title: "Challenge 03: HELP-LAB", type: "video", url: "https://www.youtube.com/embed/nf3BZ8OGv4A" },
    { title: "Challenge 04: Hunt for Treasure", type: "video", url: "https://www.youtube.com/embed/zNkJiFpm7pg" },
    { title: "Challenge 05: Launch Your Mission", type: "video", url: "https://www.youtube.com/embed/_uG6AubhnbY" },
    { title: "Challenge 06: Your Digital Print", type: "text", desc: "This very website serves as the final deliverable for Challenge 06, putting our digital skills to the test and showcasing our systemic solution to the world." }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.roadmap-card');
      const dots = gsap.utils.toArray('.roadmap-dot');
      
      cards.forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse"
          },
          x: i % 2 === 0 ? -50 : 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out"
        });
        
        gsap.from(dots[i], {
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse"
          },
          scale: 0,
          opacity: 0,
          duration: 0.5,
          delay: 0.2,
          ease: "back.out(1.7)"
        });
      });
      
      gsap.to('.roadmap-line-fill', {
        scrollTrigger: {
          trigger: '.roadmap-container',
          start: "top center",
          end: "bottom center",
          scrub: 1
        },
        height: "100%",
        ease: "none"
      });
      
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="py-24 px-4 md:px-12 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-900 overflow-hidden">
      <div className="max-w-[1200px] mx-auto" ref={containerRef}>
        <header className="mb-24 text-center">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50">The E-Lab Roadmap</h2>
          <p className="text-xl text-zinc-500 dark:text-zinc-400 mt-4 font-light">Navigating through the 6 core challenges of our journey.</p>
        </header>

        <div className="roadmap-container relative">
          {/* Vertical Line Background */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 md:-ml-0.5 bg-zinc-200 dark:bg-zinc-800 rounded-full"></div>
          {/* Animated fill line */}
          <div className="roadmap-line-fill absolute left-4 md:left-1/2 top-0 w-1 md:-ml-0.5 bg-gradient-to-b from-emerald-400 flex items-center via-emerald-500 to-emerald-600 rounded-full h-0"></div>

          <div className="space-y-24">
            {challenges.map((c, i) => (
              <div key={i} className={`relative flex items-center justify-between w-full ${i % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'} flex-row`}>
                
                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-5/12"></div>
                
                {/* Center Node */}
                <div className="roadmap-dot absolute left-4 md:left-1/2 w-6 h-6 md:w-8 md:h-8 rounded-full bg-emerald-500 border-4 border-white dark:border-zinc-950 shadow-lg z-10 -ml-2.5 md:-ml-4 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white animate-ping"></div>
                </div>

                {/* Content Card */}
                <div className="roadmap-card w-full pl-12 md:pl-0 md:w-5/12">
                  <div className="bg-white dark:bg-zinc-900 rounded-[2rem] overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-xl relative group">
                    <div className="p-6 md:p-8 z-10 relative">
                      <span className="text-emerald-500 font-mono text-xs md:text-sm uppercase tracking-widest block mb-2">Stage 0{i+1}</span>
                      <h4 className="text-xl md:text-3xl font-bold text-zinc-800 dark:text-zinc-100">{c.title}</h4>
                    </div>
                    
                    <div className="w-full aspect-video bg-zinc-200 dark:bg-zinc-800 relative overflow-hidden">
                      {c.type === 'video' ? (
                        <iframe 
                          src={c.url} 
                          title={c.title} 
                          className="w-full h-full border-0 absolute inset-0 transition-transform duration-700 group-hover:scale-105" 
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                          allowFullScreen>
                        </iframe>
                      ) : (
                        <div className="absolute inset-0 p-8 flex items-center justify-center bg-zinc-100 dark:bg-zinc-950 text-center">
                          <p className="text-zinc-600 dark:text-zinc-400 font-serif italic text-lg leading-relaxed mix-blend-luminosity">
                            "{c.desc}"
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 9. ARCHIVE / JOURNEY TIMELINE
// ----------------------------------------------------------------------
const Timeline = () => {
  const [expanded, setExpanded] = useState(0);

  const weeks = [
    { title: "Understanding the Landscape", desc: "Mapping the informal economy of Kigali. Identifying key pressure points where youth ambitions hit structural dead ends." },
    { title: "Stakeholder Mapping", desc: "Connecting with local youth syndicates, informal sector leaders, and institutional gatekeepers to chart the network of influence." },
    { title: "Field Interviews", desc: "Capturing unvarnished truths on the streets of Nyamirambo. Moving beyond surveys to deep ethnographic storytelling." },
    { title: "Strategic Proposal", desc: "Synthesizing narratives into actionable frameworks. Designing the intervention protocol to reshape urban policy." }
  ];

  return (
    <section className="py-24 px-4 md:px-12 bg-white dark:bg-zinc-950">
      <div className="max-w-[1000px] mx-auto bg-zinc-100/30 dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-50 mb-12 text-center">E-Lab Journey Archive</h2>

        <div className="space-y-4 relative">
          <div className="absolute left-6 top-6 bottom-6 w-px bg-zinc-200 dark:bg-zinc-800 hidden md:block"></div>

          {weeks.map((week, i) => (
            <div
              key={i}
              className={`relative border rounded-2xl transition-all duration-500 cursor-pointer overflow-hidden border-zinc-200 dark:border-zinc-800 ${expanded === i
                ? 'bg-zinc-200/50 dark:bg-zinc-800/50'
                : 'bg-zinc-100/50 dark:bg-zinc-900/50 hover:bg-zinc-200/30 dark:hover:bg-zinc-800/30'
                }`}
              onClick={() => setExpanded(i === expanded ? -1 : i)}
            >
              <div className="p-6 md:p-8 flex items-center justify-between z-10 relative">
                <div className="flex items-center gap-6">
                  <div className={`hidden md:flex w-3 h-3 rounded-full transition-colors duration-500 ${expanded === i ? 'bg-emerald-500 dark:bg-emerald-400' : 'bg-zinc-300 dark:bg-zinc-700'}`}></div>
                  <div>
                    <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 block mb-1">WEEK 0{i + 1}</span>
                    <h4 className="text-xl md:text-2xl font-bold text-zinc-700 dark:text-zinc-200">{week.title}</h4>
                  </div>
                </div>
                <ChevronDown className={`w-6 h-6 text-zinc-400 dark:text-zinc-500 transition-transform duration-500 ${expanded === i ? 'rotate-180 text-emerald-600 dark:text-emerald-400' : ''}`} />
              </div>

              <div className={`px-6 md:px-20 overflow-hidden transition-all duration-500 ease-in-out ${expanded === i ? 'max-h-[200px] pb-8 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="text-zinc-500 dark:text-zinc-400 border-l-2 border-emerald-500/50 dark:border-emerald-400/50 pl-4">{week.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 10. FINAL CTA — kept intentionally dark in both modes (dramatic impact)
// ----------------------------------------------------------------------
const CTA = () => {
  return (
    <section id="join" className="py-40 px-4 md:px-12 bg-emerald-950 relative overflow-hidden flex flex-col items-center justify-center text-center">
      <div className="absolute inset-0 bg-zinc-950/80"></div>

      {/* Abstract background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <Globe2 className="w-12 h-12 text-emerald-400 mx-auto mb-8 animate-pulse" />
        <h2 className="text-4xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-zinc-50 leading-[0.9] mb-12">
          The future of African cities will be designed by <span className="font-serif italic text-emerald-400">those who understand them.</span>
        </h2>

        <button onClick={() => window.dispatchEvent(new Event('open-join-modal'))} className="group relative inline-flex items-center justify-center px-12 py-5 text-lg font-bold text-zinc-950 bg-emerald-400 rounded-full overflow-hidden transition-transform hover:scale-105 duration-300 cursor-pointer">
          <span className="absolute inset-0 w-full h-full bg-zinc-50 transition-transform duration-300 origin-bottom scale-y-0 group-hover:scale-y-100"></span>
          <span className="relative flex items-center gap-3 group-hover:text-zinc-950 uppercase tracking-widest text-sm">
            Join the Frontier <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </span>
        </button>
      </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 11. FOOTER
// ----------------------------------------------------------------------
const Footer = () => {
  return (
    <footer className="bg-zinc-100 dark:bg-zinc-900 rounded-t-[3rem] px-8 py-16 md:px-16 mt-[-2rem] relative z-20 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-zinc-200 dark:border-zinc-800 pb-12 mb-8">
        <div className="md:col-span-2">
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2 mb-4">
            <Activity className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            Frontier Minds Initiative
          </h3>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-sm font-light leading-relaxed">
            A youth-led African think tank documenting urban transformation, rethinking opportunity through research and storytelling.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-mono uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-6">Navigation</h4>
          <ul className="space-y-3 text-zinc-600 dark:text-zinc-300 font-light">
            <li><a href="#challenge" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">The Challenge</a></li>
            <li><a href="#insights" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Field Insights</a></li>
            <li><a href="#framework" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Our Framework</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-mono uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-6">Connect</h4>
          <ul className="space-y-3 text-zinc-600 dark:text-zinc-300 font-light">
            <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-2">Contact <CornerDownRight className="w-3 h-3" /></a></li>
            <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-2">Twitter / X <CornerDownRight className="w-3 h-3" /></a></li>
            <li><a href="#" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-2">LinkedIn <CornerDownRight className="w-3 h-3" /></a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between text-sm text-zinc-400 dark:text-zinc-500 font-mono uppercase tracking-widest">
        <p>&copy; {new Date().getFullYear()} Frontier Minds Initiative.</p>
        <div className="flex items-center gap-3 mt-4 md:mt-0 bg-white dark:bg-zinc-950 px-4 py-2 rounded-full border border-zinc-200 dark:border-zinc-800">
          <span>Research System Operational</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]"></span>
        </div>
      </div>
    </footer>
  );
};

// ----------------------------------------------------------------------
// MAIN EXPORT COMPONENT
// ----------------------------------------------------------------------
export default function FMIDocumentarySite() {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('fmi-theme');
    if (stored !== null) return stored === 'dark';
    return true; // default: dark
  });

  const toggleTheme = () => {
    setIsDark(prev => {
      const next = !prev;
      localStorage.setItem('fmi-theme', next ? 'dark' : 'light');
      return next;
    });
  };

  return (
    <div className={`min-h-screen font-sans selection:bg-emerald-400 selection:text-zinc-950 ${isDark ? 'dark' : ''} bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50`}>
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 15s linear infinite; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
      `}} />
      <NoiseOverlay isDark={isDark} />
      <JoinModal />
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <Hero />
      <MissionStatement />
      <GrandChallenge />
      <GrandOpportunity />
      <Prototype />
      <FieldInsights />
      <Philosophy />
      <Protocol />
      <Members />
      <SixChallenges />
      <Timeline />
      <CTA />
      <Footer />
    </div>
  );
}
