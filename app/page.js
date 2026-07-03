'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Mail,
  Phone,
  Linkedin,
  Menu,
  X,
  Compass,
  Sparkles,
  Award,
  TrendingDown,
  Users,
  Heart,
  Shuffle,
  Quote,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

/* ---------- IMAGES (curated editorial) ---------- */
const IMG = {
  hero: 'https://images.unsplash.com/photo-1559075403-a91eebbc7d03?auto=format&fit=crop&w=2400&q=80',
  team: 'https://images.unsplash.com/photo-1698051936160-ccdae2503199?auto=format&fit=crop&w=2000&q=80',
  services: 'https://images.unsplash.com/photo-1613871758600-fb390c5d3fbb?auto=format&fit=crop&w=2000&q=80',
  testimonials: 'https://images.unsplash.com/photo-1513563326940-e76e4641069e?auto=format&fit=crop&w=2400&q=80',
  cta: 'https://images.unsplash.com/photo-1718257515626-3dd78dcf206b?auto=format&fit=crop&w=2400&q=80',
};

/* ---------- MOTION HELPERS ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.08, ease: [0.19, 1, 0.22, 1] },
  }),
};

const wordReveal = {
  hidden: { opacity: 0, y: '110%' },
  visible: (i = 0) => ({
    opacity: 1,
    y: '0%',
    transition: { duration: 0.9, delay: 0.05 + i * 0.05, ease: [0.19, 1, 0.22, 1] },
  }),
};

/* ---------- LOGO WORDMARK ---------- */
const Logo = ({ light = false }) => (
  <a href="#top" className="flex items-center gap-3 select-none" aria-label="George & Milton home">
    <span
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border ${
        light ? 'border-white/30 text-white' : 'border-ink-900/25 text-ink-900'
      }`}
      aria-hidden="true"
    >
      <span className="font-serif text-[15px] leading-none tracking-tight">G<span className="mx-[1px] opacity-70">&amp;</span>M</span>
    </span>
    <span className="hidden sm:flex flex-col leading-none">
      <span
        className={`font-serif text-[17px] tracking-wide ${
          light ? 'text-white' : 'text-ink-900'
        }`}
      >
        George <span className="opacity-70">&amp;</span> Milton
      </span>
      <span
        className={`mt-1 text-[9px] uppercase tracking-[0.28em] ${
          light ? 'text-white/60' : 'text-ink-900/55'
        }`}
      >
        People &nbsp;·&nbsp; Culture &nbsp;·&nbsp; Advisory
      </span>
    </span>
  </a>
);

/* ---------- NAVIGATION ---------- */
const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections = ['team', 'services', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const items = [
    { label: 'Our Team', href: '#team', id: 'team' },
    { label: 'Our Services', href: '#services', id: 'services' },
    { label: 'Contact Us', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink-900/85 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container flex h-20 items-center justify-between">
        <Logo light />
        <nav className="hidden md:flex items-center gap-10">
          {items.map((it) => (
            <a
              key={it.id}
              href={it.href}
              className={`relative text-[13px] tracking-[0.14em] uppercase transition-colors ${
                active === it.id ? 'text-white' : 'text-white/70 hover:text-white'
              }`}
            >
              {it.label}
              <span
                className={`absolute -bottom-2 left-1/2 h-px -translate-x-1/2 bg-brand-light transition-all duration-500 ${
                  active === it.id ? 'w-6 opacity-100' : 'w-0 opacity-0'
                }`}
              />
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-[12px] uppercase tracking-[0.18em] text-white transition-all hover:border-white/60 hover:bg-white hover:text-ink-900"
        >
          Get in touch <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </a>
        <button
          className="md:hidden text-white"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" strokeWidth={1.5} /> : <Menu className="h-6 w-6" strokeWidth={1.5} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-ink-900/95 backdrop-blur-xl overflow-hidden border-t border-white/5"
          >
            <div className="container py-8 flex flex-col gap-6">
              {items.map((it) => (
                <a
                  key={it.id}
                  href={it.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-3xl text-white"
                >
                  {it.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

/* ---------- HERO ---------- */
const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  const heading = 'We are a global people and culture excellence advisory firm.';
  const words = heading.split(' ');

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[720px] w-full overflow-hidden bg-ink-900">
      {/* Parallax cinematic background */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={IMG.hero}
          alt="Modern global skyline at dusk"
          className="h-full w-full object-cover"
        />
      </motion.div>
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/55 to-ink-900" />
      <div
        className="absolute inset-0 opacity-70 mix-blend-overlay animate-gradient-shift"
        style={{
          background:
            'radial-gradient(60% 50% at 20% 30%, rgba(35,77,140,0.35), transparent 60%), radial-gradient(50% 60% at 80% 70%, rgba(24,63,115,0.35), transparent 60%)',
          backgroundSize: '200% 200%',
        }}
      />
      <div className="noise" />

      {/* Top hairline / eyebrow */}
      <motion.div
        style={{ opacity }}
        className="absolute inset-x-0 top-28 md:top-32 z-10"
      >
        <div className="container flex items-center gap-4">
          <span className="h-px w-10 bg-brand-light" />
          <span className="text-[11px] uppercase tracking-[0.35em] text-white/70">
            George &amp; Milton &nbsp;·&nbsp; Global Advisory
          </span>
        </div>
      </motion.div>

      {/* Copy */}
      <div className="relative z-10 flex h-full items-center">
        <div className="container">
          <div className="max-w-5xl">
            <h1 className="font-serif text-white text-[42px] sm:text-[58px] md:text-[76px] lg:text-[92px] leading-[1.02] tracking-[-0.02em] text-balance">
              {words.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden align-bottom pr-3">
                  <motion.span
                    variants={wordReveal}
                    initial="hidden"
                    animate="visible"
                    custom={i}
                    className="inline-block"
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9, ease: [0.19, 1, 0.22, 1] }}
              className="mt-10 max-w-2xl space-y-5 text-[15px] md:text-[16px] leading-[1.75] text-white/75 text-pretty"
            >
              <p>
                George &amp; Milton is a global HR, People Practices, and Culture advisory where we combine executive search, people strategy and culture transformation under one advisory model, helping growing businesses hire better, retain longer, and scale faster.
              </p>
              <p>
                We develop strategies that nurture and empower talent in a VUCAH world, one that is volatile, uncertain, complex, ambiguous, and hyperfast.
              </p>
              <p>
                Our aspiration is to be among the world&apos;s top three most innovative and effective HR consultancies. We don&apos;t just create strategic frameworks; we partner with organizations to execute them, ensuring meaningful and measurable outcomes.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.4, ease: [0.19, 1, 0.22, 1] }}
              className="mt-12 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-white text-ink-900 px-8 py-4 text-[12px] uppercase tracking-[0.22em] transition-all hover:bg-brand hover:text-white"
              >
                Contact Us
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
              </a>
              <a
                href="#services"
                className="group inline-flex items-center gap-3 rounded-full border border-white/25 text-white px-8 py-4 text-[12px] uppercase tracking-[0.22em] transition-all hover:border-white/70 hover:bg-white/5"
              >
                Explore Services
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 inset-x-0 z-10"
      >
        <div className="container flex items-center justify-between text-[10px] uppercase tracking-[0.35em] text-white/50">
          <span>Est. worldwide</span>
          <div className="flex items-center gap-3">
            <span>Scroll</span>
            <span className="block h-8 w-px bg-white/40" />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

/* ---------- SECTION HEADING ---------- */
const SectionEyebrow = ({ children, dark = false }) => (
  <div className="flex items-center gap-4">
    <span className={`h-px w-8 ${dark ? 'bg-brand-light' : 'bg-brand'}`} />
    <span
      className={`text-[11px] uppercase tracking-[0.35em] ${
        dark ? 'text-white/60' : 'text-ink-900/60'
      }`}
    >
      {children}
    </span>
  </div>
);

/* ---------- TEAM ---------- */
const TEAM = [
  { name: 'Rajesh Kumar', role: 'Founding Partner' },
  { name: 'Shalini Shrivastava', role: 'Founding Partner' },
  { name: 'Anjani Kumar', role: 'Partner' },
  { name: 'Saikrishna Srikar B.', role: 'Partner' },
  { name: 'Aditya Mohan', role: 'Partner' },
  { name: 'Shoumik Rahate', role: 'Partner' },
];

const initials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

const TeamSection = () => (
  <section id="team" className="relative overflow-hidden bg-ink-900 text-white noise">
    <div
      className="absolute inset-0 opacity-[0.14] pointer-events-none"
      style={{
        backgroundImage: `url(${IMG.team})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      aria-hidden="true"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-800 to-ink-900" />

    <div className="relative container py-28 md:py-40">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeUp}
      >
        <SectionEyebrow dark>The People Behind The Practice</SectionEyebrow>
        <h2 className="mt-6 font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-[-0.01em] text-balance">
          Our Core Team Members
        </h2>
        <div className="mt-8 hairline max-w-md" />
      </motion.div>

      <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
        {TEAM.map((m, i) => (
          <motion.div
            key={m.name}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            custom={i}
            className="group relative"
          >
            <div className="glass-dark rounded-2xl p-8 md:p-10 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-brand-light/40 group-hover:shadow-[0_30px_80px_-30px_rgba(35,77,140,0.55)]">
              <div className="relative mx-auto h-32 w-32 md:h-36 md:w-36">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand/25 to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative h-full w-full rounded-full border border-white/15 bg-gradient-to-br from-ink-700 to-ink-900 flex items-center justify-center overflow-hidden">
                  {/* Monochrome silhouette placeholder */}
                  <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full opacity-30" aria-hidden="true">
                    <defs>
                      <radialGradient id={`g${i}`} cx="50%" cy="35%" r="60%">
                        <stop offset="0%" stopColor="#234D8C" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#070B11" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <rect width="100" height="100" fill={`url(#g${i})`} />
                    <circle cx="50" cy="38" r="14" fill="#FAFAF8" fillOpacity="0.85" />
                    <path d="M20 92 C 25 68, 45 60, 50 60 C 55 60, 75 68, 80 92 Z" fill="#FAFAF8" fillOpacity="0.85" />
                  </svg>
                  <span className="relative font-serif text-3xl tracking-wide text-white/90">
                    {initials(m.name)}
                  </span>
                </div>
              </div>
              <div className="mt-8 text-center">
                <h3 className="font-serif text-2xl md:text-[26px] leading-tight tracking-tight">
                  {m.name}
                </h3>
                <p className="mt-2 text-[11px] uppercase tracking-[0.28em] text-white/50">
                  {m.role}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-center">
                <span className="h-px w-8 bg-brand-light/60 transition-all duration-500 group-hover:w-16" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- SERVICES ---------- */
const SERVICES = [
  {
    icon: Compass,
    title: 'Creating a compelling VMV (Vision, Mission and Values)',
  },
  {
    icon: Sparkles,
    title:
      'Spotting Budding Talent (APEX talent with Ability, Passion, Execution and The X-factor) From Across The World',
  },
  {
    icon: Award,
    title: 'Branding The Culture of an Organization',
  },
  {
    icon: TrendingDown,
    title: 'Lowering Attrition Rate Strategies',
  },
  {
    icon: Users,
    title: 'Creating People Strategies That Will Rival The Best',
  },
  {
    icon: Heart,
    title: 'Employee Engagement Strategy',
  },
  {
    icon: Shuffle,
    title: 'Change Management Consulting',
  },
];

const ServicesSection = () => (
  <section id="services" className="relative bg-canvas text-ink-900">
    <div className="container py-28 md:py-40">
      {/* Intro */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUp}
          className="lg:col-span-7"
        >
          <SectionEyebrow>What We Do</SectionEyebrow>
          <h2 className="mt-6 font-serif text-4xl md:text-6xl lg:text-[76px] leading-[1.02] tracking-[-0.02em] text-balance">
            Your business can only grow as fast as your talent can.
          </h2>
          <p className="mt-8 font-serif italic text-2xl md:text-3xl text-ink-900/70 max-w-2xl">
            If that&apos;s a challenge, let&apos;s get in touch.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
          viewport={{ once: true, margin: '-100px' }}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <img
              src={IMG.services}
              alt="Editorial view of a global business district"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden md:block h-24 w-24 border border-brand/30" />
        </motion.div>
      </div>

      {/* Services list */}
      <div className="mt-24 md:mt-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUp}
        >
          <SectionEyebrow>Our Services</SectionEyebrow>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                custom={i}
                className="group relative flex flex-col justify-between rounded-lg border border-ink-900/10 bg-white p-8 md:p-10 min-h-[280px] transition-all duration-500 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_30px_60px_-30px_rgba(24,63,115,0.35)]"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink-900/15 text-brand transition-all duration-500 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.4} />
                  </span>
                  <span className="font-serif text-sm text-ink-900/40">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-10 font-serif text-[22px] md:text-[26px] leading-[1.2] tracking-[-0.01em] text-balance">
                  {s.title}
                </h3>
                <div className="mt-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-ink-900/50 transition-colors group-hover:text-brand">
                  <span>Read More</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
          viewport={{ once: true, margin: '-100px' }}
          className="mt-20 md:mt-24 max-w-3xl font-serif text-2xl md:text-3xl leading-[1.35] text-ink-900/85 text-pretty"
        >
          Whether you&apos;re scaling a startup, transforming a legacy business, or strengthening leadership capability, we help build organizations designed for long-term success.
        </motion.p>
      </div>
    </div>
  </section>
);

/* ---------- TESTIMONIALS ---------- */
const TESTIMONIAL_SLIDES = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
];

const TestimonialsSection = () => {
  const [idx, setIdx] = useState(0);
  const total = TESTIMONIAL_SLIDES.length;
  const go = (dir) => setIdx((i) => (i + dir + total) % total);

  return (
    <section className="relative overflow-hidden bg-ink-900 text-white noise">
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: `url(${IMG.testimonials})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-800/95 to-ink-900" />

      <div className="relative container py-28 md:py-40">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUp}
        >
          <SectionEyebrow dark>Trusted Partners</SectionEyebrow>
          <h2 className="mt-6 font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-[-0.01em]">
            Testimonials
          </h2>
        </motion.div>

        <div className="relative mt-16 md:mt-24 mx-auto max-w-4xl">
          <Quote
            className="absolute -top-8 -left-4 md:-top-14 md:-left-10 h-32 w-32 md:h-52 md:w-52 text-brand-light/15"
            strokeWidth={0.6}
            aria-hidden="true"
          />

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={TESTIMONIAL_SLIDES[idx].id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
              className="glass-dark rounded-2xl p-10 md:p-16 text-center"
            >
              <p className="font-serif italic text-2xl md:text-4xl leading-[1.35] text-white/85 text-balance">
                More client stories coming soon
              </p>
              <div className="mx-auto mt-10 h-px w-16 bg-brand-light/60" />
              <p className="mt-6 text-[11px] uppercase tracking-[0.35em] text-white/40">
                George &amp; Milton &nbsp;·&nbsp; Confidential Engagements Underway
              </p>
            </motion.blockquote>
          </AnimatePresence>

          {/* Controls */}
          <div className="mt-10 flex items-center justify-between">
            <div className="flex gap-2">
              {TESTIMONIAL_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-px transition-all duration-500 ${
                    i === idx ? 'w-12 bg-white' : 'w-6 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => go(-1)}
                aria-label="Previous"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition-all hover:border-white hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition-all hover:border-white hover:text-white"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- CONTACT CTA ---------- */
const ContactSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section id="contact" ref={ref} className="relative bg-canvas text-ink-900">
      <div className="container py-28 md:py-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeUp}
            className="lg:col-span-7"
          >
            <SectionEyebrow>Get In Touch</SectionEyebrow>
            <h2 className="mt-6 font-serif text-4xl md:text-6xl lg:text-[80px] leading-[1.02] tracking-[-0.02em] text-balance">
              People will always remain your greatest advantage.
            </h2>
            <p className="mt-8 max-w-2xl text-[16px] md:text-[18px] leading-[1.7] text-ink-900/75 text-pretty">
              Let&apos;s build organizations that attract, develop, engage, and inspire exceptional talent.
            </p>

            <div className="mt-10 hairline max-w-md" />

            <div className="mt-10">
              <p className="font-serif text-2xl md:text-3xl">Contact George &amp; Milton</p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { icon: Mail, label: 'Email', value: 'hello@georgeandmilton.com', href: 'mailto:hello@georgeandmilton.com' },
                  { icon: Phone, label: 'Phone', value: '+91 · Global', href: 'tel:+910000000000' },
                  { icon: Linkedin, label: 'LinkedIn', value: 'George & Milton', href: 'https://linkedin.com' },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="group flex items-start gap-4 rounded-lg border border-ink-900/10 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_20px_40px_-25px_rgba(24,63,115,0.35)]"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 text-brand transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-ink-900/50">{label}</p>
                      <p className="mt-1 text-sm text-ink-900">{value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-12">
              <a
                href="mailto:hello@georgeandmilton.com"
                className="group inline-flex items-center gap-3 rounded-full bg-ink-900 text-white px-8 py-4 text-[12px] uppercase tracking-[0.22em] transition-all hover:bg-brand"
              >
                Start a Conversation
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
              </a>
            </div>
          </motion.div>

          {/* Visual */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-lg aspect-[3/4]">
              <motion.img
                src={IMG.cta}
                alt="Modern skyline at dusk"
                style={{ y }}
                className="absolute inset-0 h-[115%] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/20 to-transparent" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(24,63,115,0.15), transparent 50%)' }} />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="text-[11px] uppercase tracking-[0.35em] text-white/70">Global · Advisory</p>
                <p className="mt-3 font-serif text-3xl md:text-4xl leading-tight">
                  Built for organizations designed to last.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- FOOTER ---------- */
const Footer = () => (
  <footer className="relative bg-canvas border-t border-ink-900/10">
    <div className="container py-14 flex flex-col md:flex-row gap-8 md:gap-4 items-start md:items-center justify-between">
      <Logo />
      <div className="flex items-center gap-8 text-[12px] text-ink-900/60">
        <a href="#team" className="link-underline">Our Team</a>
        <a href="#services" className="link-underline">Our Services</a>
        <a href="#contact" className="link-underline">Contact</a>
      </div>
      <p className="text-[11px] uppercase tracking-[0.28em] text-ink-900/40">
        © {new Date().getFullYear()} George &amp; Milton
      </p>
    </div>
  </footer>
);

/* ---------- APP ---------- */
const App = () => {
  return (
    <main className="relative min-h-screen bg-canvas text-ink-900 selection:bg-brand selection:text-canvas">
      <Nav />
      <Hero />
      <TeamSection />
      <ServicesSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default App;
