import { useState, useEffect, useRef } from 'react';
import './App.css';

// ── Hooks ─────────────────────────────────────────────────────────────

function useScrollReveal(threshold = 0.12) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function useParallax() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const handle = (e: MouseEvent) => {
      setPos({
        x: (e.clientX / window.innerWidth - 0.5) * 38,
        y: (e.clientY / window.innerHeight - 0.5) * 26,
      });
    };
    window.addEventListener('mousemove', handle, { passive: true });
    return () => window.removeEventListener('mousemove', handle);
  }, []);
  return pos;
}

function useCountUp(target: number, duration = 1800) {
  const [value, setValue] = useState(0);
  const [triggered, setTriggered] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || triggered) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setTriggered(true);
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setValue(Math.floor(eased * target));
          if (p < 1) requestAnimationFrame(tick);
          else setValue(target);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration, triggered]);
  return { ref, value };
}

function useNavScroll() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);
  return scrolled;
}

// ── SVG Illustrations ─────────────────────────────────────────────────

function AntSVG({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 50 60" fill="none" style={style} aria-hidden="true">
      <ellipse cx="25" cy="47" rx="9" ry="11" fill="currentColor" />
      <ellipse cx="25" cy="28" rx="6" ry="7" fill="currentColor" />
      <circle cx="25" cy="13" r="7" fill="currentColor" />
      <path d="M21 8 Q15 2 9 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M29 8 Q35 2 41 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M18 11 Q14 10 12 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M32 11 Q36 10 38 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 24 Q11 19 7 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M20 28 Q10 28 6 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M20 32 Q11 37 8 42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M30 24 Q39 19 43 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M30 28 Q40 28 44 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M30 32 Q39 37 42 42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SpiderSVG({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 60 62" fill="none" style={style} aria-hidden="true">
      <line x1="30" y1="0" x2="30" y2="16" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <ellipse cx="30" cy="32" rx="10" ry="12" fill="currentColor" />
      <circle cx="30" cy="18" r="7" fill="currentColor" />
      <circle cx="26" cy="16" r="1.8" fill="white" />
      <circle cx="34" cy="16" r="1.8" fill="white" />
      <path d="M21 24 Q11 17 4 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M20 30 Q10 28 3 27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M20 36 Q10 38 5 42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M21 42 Q12 47 8 54" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M39 24 Q49 17 56 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M40 30 Q50 28 57 27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M40 36 Q50 38 55 42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M39 42 Q48 47 52 54" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function LeafSVG({ style, v = 0 }: { style?: React.CSSProperties; v?: number }) {
  const paths = [
    'M22 38 C10 32 4 20 8 10 C12 2 22 2 22 14 C22 2 32 2 36 10 C40 20 34 32 22 38Z',
    'M20 36 C6 28 4 14 12 7 C16 3 24 5 20 14 C26 2 38 7 34 20 C31 30 26 36 20 36Z',
    'M22 37 C7 32 3 18 9 9 C13 3 23 4 22 15 C24 3 36 6 36 18 C36 29 31 36 22 37Z',
  ];
  const stems = ['M22 38 L22 14', 'M20 36 L20 14', 'M22 37 L22 15'];
  return (
    <svg viewBox="0 0 44 42" fill="none" style={style} aria-hidden="true">
      <path d={paths[v % 3]} fill="currentColor" />
      <path d={stems[v % 3]} stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
    </svg>
  );
}

function MosquitoSVG({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 58 52" fill="none" style={style} aria-hidden="true">
      <ellipse cx="29" cy="29" rx="4" ry="13" fill="currentColor" transform="rotate(-10 29 29)" />
      <circle cx="24" cy="14" r="5" fill="currentColor" />
      <path d="M22 19 Q17 26 13 35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M27 23 Q18 10 7 14 Q13 25 27 27" fill="currentColor" opacity="0.4" />
      <path d="M31 21 Q40 8 53 11 Q47 22 31 25" fill="currentColor" opacity="0.4" />
      <path d="M25 32 Q18 36 14 44" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M33 32 Q40 36 44 44" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function WaveDivider({ from, to, flip = false }: { from: string; to: string; flip?: boolean }) {
  return (
    <div style={{ background: to, lineHeight: 0 }} aria-hidden="true">
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        style={{ display: 'block', width: '100%', height: 72, transform: flip ? 'scaleY(-1)' : 'none' }}
      >
        <path d="M0,36 C240,72 480,0 720,36 C960,72 1200,0 1440,36 L1440,72 L0,72 Z" fill={from} />
      </svg>
    </div>
  );
}

// ── Data ──────────────────────────────────────────────────────────────

const SERVICES = [
  {
    icon: (
      <svg viewBox="0 0 36 36" fill="none" width="28" height="28" aria-hidden="true">
        <ellipse cx="18" cy="25" rx="8" ry="10" fill="currentColor" />
        <ellipse cx="18" cy="15" rx="5.5" ry="6" fill="currentColor" />
        <circle cx="18" cy="7" r="5" fill="currentColor" />
        <path d="M14 12 Q7 10 4 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M14 15 Q6 15 3 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M14 18 Q7 21 5 26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M22 12 Q29 10 32 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M22 15 Q30 15 33 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M22 18 Q29 21 31 26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    title: 'General Pest Control',
    desc: "Comprehensive elimination of ants, cockroaches, spiders and other intruders using targeted, eco-safe treatments.",
    accent: '#1A3C2A',
    tag: 'Most Popular',
  },
  {
    icon: (
      <svg viewBox="0 0 36 36" fill="none" width="28" height="28" aria-hidden="true">
        <ellipse cx="18" cy="22" rx="9" ry="11" fill="currentColor" />
        <ellipse cx="18" cy="12" rx="7" ry="7" fill="currentColor" />
        <path d="M14 7 Q10 3 5 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M22 7 Q26 3 31 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="14" cy="11" r="1.8" fill="white" />
        <circle cx="22" cy="11" r="1.8" fill="white" />
        <path d="M15 18 Q10 21 8 31" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M21 18 Q26 21 28 31" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Rodent Control',
    desc: "Humane removal of mice and rats with long-term exclusion strategies that keep your home protected for good.",
    accent: '#C4622D',
    tag: null,
  },
  {
    icon: (
      <svg viewBox="0 0 36 36" fill="none" width="28" height="28" aria-hidden="true">
        <path d="M18 3 C18 3 11 8 9 16 C7 22 9 29 18 33 C27 29 29 22 27 16 C25 8 18 3 18 3Z" fill="currentColor" />
        <path d="M9 16 Q2 11 2 4 Q8 7 11 14" fill="currentColor" opacity="0.55" />
        <path d="M27 16 Q34 11 34 4 Q28 7 25 14" fill="currentColor" opacity="0.55" />
        <circle cx="13" cy="15" r="1.8" fill="white" />
        <circle cx="23" cy="15" r="1.8" fill="white" />
        <path d="M14 21 Q18 25 22 21" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Wildlife Management',
    desc: "Safe relocation of raccoons, squirrels, and opossums from your property — with compassion and full exclusion.",
    accent: '#4A7C59',
    tag: null,
  },
  {
    icon: (
      <svg viewBox="0 0 36 36" fill="none" width="28" height="28" aria-hidden="true">
        <rect x="3" y="18" width="30" height="14" rx="3" fill="currentColor" />
        <path d="M3 22 Q7.5 17 12 22 Q16.5 27 21 22 Q25.5 17 33 22" stroke="white" strokeWidth="1.5" fill="none" />
        <path d="M10 18 L10 9 Q10 4 15 4 L21 4 Q26 4 26 9 L26 18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="18" cy="23" r="3.5" fill="white" opacity="0.35" />
      </svg>
    ),
    title: 'Termite Treatment',
    desc: "Advanced detection and elimination protecting your home's structural integrity for decades to come.",
    accent: '#1A3C2A',
    tag: null,
  },
  {
    icon: (
      <svg viewBox="0 0 36 36" fill="none" width="28" height="28" aria-hidden="true">
        <path d="M4 13 C4 13 18 6 32 13 L32 29 C32 29 18 36 4 29 Z" fill="currentColor" />
        <circle cx="11" cy="18" r="2.2" fill="white" opacity="0.65" />
        <circle cx="18" cy="15" r="2.2" fill="white" opacity="0.65" />
        <circle cx="25" cy="18" r="2.2" fill="white" opacity="0.65" />
        <circle cx="14" cy="24" r="2.2" fill="white" opacity="0.65" />
        <circle cx="22" cy="24" r="2.2" fill="white" opacity="0.65" />
      </svg>
    ),
    title: 'Bed Bug Elimination',
    desc: "Total heat and chemical eradication that destroys infestations at every life stage — no survivors.",
    accent: '#C4622D',
    tag: null,
  },
  {
    icon: (
      <svg viewBox="0 0 36 36" fill="none" width="28" height="28" aria-hidden="true">
        <path d="M18 2 C18 2 9 9 9 18 C9 25 13 31 18 33 C23 31 27 25 27 18 C27 9 18 2 18 2Z" fill="currentColor" />
        <path d="M18 33 L18 2" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
        <path d="M9 18 C11 16 15 18 18 16 C21 14 23 16 27 18" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
        <circle cx="18" cy="13" r="3.5" fill="white" opacity="0.28" />
      </svg>
    ),
    title: 'Eco-Friendly Plans',
    desc: "Plant-based and low-toxicity treatments that are tough on pests but safe for your children, pets, and the planet.",
    accent: '#4A7C59',
    tag: 'Green Choice',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Book a Free Inspection',
    desc: 'Call, text, or book online in under a minute. A certified technician visits at no charge.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="48" height="48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
        <rect x="12" y="14" width="24" height="22" rx="3" stroke="currentColor" strokeWidth="2" />
        <path d="M17 14 L17 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M31 14 L31 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 20 L36 20" stroke="currentColor" strokeWidth="2" />
        <path d="M18 27 L22 31 L30 23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Custom Treatment Plan',
    desc: "We analyze your situation and design a targeted solution based on pest type, severity, and your home's layout.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="48" height="48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
        <circle cx="24" cy="20" r="8" stroke="currentColor" strokeWidth="2" />
        <path d="M17 34 C17 30 21 28 24 28 C27 28 31 30 31 34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M34 14 L38 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="36" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Stay Pest-Free — Guaranteed',
    desc: "We treat and follow up until the job is done. If pests return between visits, so do we — at zero extra cost.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="48" height="48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="currentColor" opacity="0.12" />
        <path d="M24 10 C24 10 12 16 12 26 C12 34 17 40 24 42 C31 40 36 34 36 26 C36 16 24 10 24 10Z" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M18 25 L22 29 L31 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const TESTIMONIALS = [
  {
    text: "PControl eliminated our roach infestation in a single visit. The technician explained every step. The eco-safe treatment was perfect with young kids in the house.",
    name: 'Sarah M.',
    role: 'Homeowner, Austin TX',
    initials: 'SM',
    bg: '#1A3C2A',
  },
  {
    text: "Two companies missed our termite problem. PControl found it immediately. The treatment worked and they followed up twice. Absolutely worth every penny.",
    name: 'James R.',
    role: 'Property Manager',
    initials: 'JR',
    bg: '#C4622D',
  },
  {
    text: "They removed a family of raccoons from our attic humanely and sealed every entry point. Friendly, thorough, and no issues since. Highly recommend.",
    name: 'Linda P.',
    role: 'Homeowner, Dallas TX',
    initials: 'LP',
    bg: '#4A7C59',
  },
];

const STATS = [
  { target: 15, suffix: '+', label: 'Years Experience' },
  { target: 40, suffix: 'K+', label: 'Homes Protected' },
  { target: 98, suffix: '%', label: 'Success Rate' },
  { target: 24, suffix: '/7', label: 'Emergency Support' },
];

// ── Navbar ────────────────────────────────────────────────────────────

function Navbar() {
  const scrolled = useNavScroll();
  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <a href="#" className="navbar-logo" aria-label="PControl home">
        <div className="logo-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none" width="20" height="20">
            <path d="M16 2 C16 2 5 9 5 19 C5 27 10 31 16 32 C22 31 27 27 27 19 C27 9 16 2 16 2Z" fill="currentColor" />
            <path d="M11 18 L15 22 L22 14" stroke="#1A3C2A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        PControl
      </a>
      <ul className="navbar-links" role="list">
        <li><a href="#services">Services</a></li>
        <li><a href="#how-it-works">Process</a></li>
        <li><a href="#testimonials">Reviews</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <a href="tel:+18005551234" className="btn-nav" aria-label="Call for a free inspection">
        <svg viewBox="0 0 20 20" fill="currentColor" width="15" height="15" aria-hidden="true">
          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
        </svg>
        Free Inspection
      </a>
    </nav>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────

function HeroSection() {
  const px = useParallax();
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-leaf hl-1" style={{ transform: `translate(${px.x * -1.8}px,${px.y * -1.3}px)` }}>
          <LeafSVG style={{ width: 90, height: 90, color: '#4A7C59', opacity: 0.3 }} v={0} />
        </div>
        <div className="hero-leaf hl-2" style={{ transform: `translate(${px.x * 2}px,${px.y * 1.6}px)` }}>
          <LeafSVG style={{ width: 60, height: 60, color: '#F5A623', opacity: 0.28 }} v={1} />
        </div>
        <div className="hero-leaf hl-3" style={{ transform: `translate(${px.x * -1.2}px,${px.y * 2}px)` }}>
          <AntSVG style={{ width: 64, height: 64, color: '#1A3C2A', opacity: 0.18 }} />
        </div>
        <div className="hero-leaf hl-4" style={{ transform: `translate(${px.x * 2.2}px,${px.y * -1.1}px)` }}>
          <SpiderSVG style={{ width: 68, height: 68, color: '#1A3C2A', opacity: 0.14 }} />
        </div>
        <div className="hero-leaf hl-5" style={{ transform: `translate(${px.x * -0.8}px,${px.y * 1.8}px)` }}>
          <MosquitoSVG style={{ width: 56, height: 56, color: '#C4622D', opacity: 0.18 }} />
        </div>
        <div className="hero-leaf hl-6" style={{ transform: `translate(${px.x * 1.5}px,${px.y * 0.7}px)` }}>
          <LeafSVG style={{ width: 75, height: 75, color: '#4A7C59', opacity: 0.22 }} v={2} />
        </div>
      </div>

      <div className="hero-inner">
        <div className="hero-text">
          <div className="hero-pill">
            <span className="hero-pill-dot" aria-hidden="true" />
            Trusted by 40,000+ Texas families
          </div>
          <h1 id="hero-heading">
            Your Home,<br />
            <span className="hero-em">
              Pest&#8209;Free.
              <svg viewBox="0 0 220 14" aria-hidden="true" className="squiggle">
                <path d="M0 7 Q27.5 0 55 7 Q82.5 14 110 7 Q137.5 0 165 7 Q192.5 14 220 7" stroke="#F5A623" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              </svg>
            </span><br />
            Guaranteed.
          </h1>
          <p className="hero-desc">
            Professional pest and wildlife control backed by 15 years of expertise,
            eco-safe treatments, and an iron-clad satisfaction guarantee.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-amber">
              Get Free Inspection
              <svg viewBox="0 0 20 20" fill="currentColor" width="17" height="17" aria-hidden="true">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="tel:+18005551234" className="btn btn-ghost-forest">
              <svg viewBox="0 0 20 20" fill="currentColor" width="17" height="17" aria-hidden="true">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              (800) 555-1234
            </a>
          </div>
          <div className="hero-trust" role="list" aria-label="Trust badges">
            {['Licensed & Insured', 'EPA Certified', 'Same-Day Available'].map((b) => (
              <span key={b} className="hero-trust-item" role="listitem">
                <svg viewBox="0 0 16 16" fill="currentColor" width="11" height="11" aria-hidden="true">
                  <path fillRule="evenodd" d="M16 8A8 8 0 110 8a8 8 0 0116 0zm-3.97-3.03a.75.75 0 00-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 00-1.06 1.06L6.97 11.03a.75.75 0 001.079-.02l3.992-4.99a.75.75 0 00-.01-1.05z" clipRule="evenodd" />
                </svg>
                {b}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-blob" style={{ transform: `translate(${px.x * 0.3}px,${px.y * 0.25}px)` }}>
            <div className="blob-shape" />
            <div className="blob-content">
              <svg viewBox="0 0 180 200" fill="none" width="200" height="220">
                <circle cx="90" cy="110" r="78" stroke="#4A7C59" strokeWidth="1.5" strokeDasharray="7 5" opacity="0.4" />
                <circle cx="90" cy="110" r="60" stroke="#F5A623" strokeWidth="1.5" strokeDasharray="4 7" opacity="0.3" />
                <rect x="46" y="100" width="88" height="72" rx="4" fill="#1A3C2A" />
                <path d="M32 104 L90 46 L148 104 Z" fill="#2D5A3D" />
                <path d="M32 104 L90 46 L148 104" stroke="#4A7C59" strokeWidth="3" strokeLinejoin="round" />
                <rect x="76" y="140" width="28" height="32" rx="14" fill="#F5A623" />
                <circle cx="100" cy="158" r="2.5" fill="#1A3C2A" />
                <rect x="56" y="112" width="22" height="18" rx="3" fill="#FFFBF0" opacity="0.9" />
                <line x1="67" y1="112" x2="67" y2="130" stroke="#4A7C59" strokeWidth="1.5" />
                <rect x="102" y="112" width="22" height="18" rx="3" fill="#FFFBF0" opacity="0.9" />
                <line x1="113" y1="112" x2="113" y2="130" stroke="#4A7C59" strokeWidth="1.5" />
                <path d="M90 66 C90 66 78 72 78 82 C78 92 90 100 90 100 C90 100 102 92 102 82 C102 72 90 66 90 66Z" fill="#F5A623" />
                <path d="M85 83 L89 87 L97 79" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <div className="blob-accent ba-1" style={{ transform: `translate(${px.x * 2.8}px,${px.y * 2.2}px)` }}>
            <AntSVG style={{ width: 50, height: 50, color: '#F5A623' }} />
          </div>
          <div className="blob-accent ba-2" style={{ transform: `translate(${px.x * -2.2}px,${px.y * 1.8}px)` }}>
            <SpiderSVG style={{ width: 46, height: 46, color: '#4A7C59' }} />
          </div>
          <div className="blob-accent ba-3" style={{ transform: `translate(${px.x * 1.6}px,${px.y * -2.4}px)` }}>
            <LeafSVG style={{ width: 40, height: 40, color: '#C4622D' }} v={2} />
          </div>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <div className="scroll-pill" />
      </div>
    </section>
  );
}

// ── Trust Belt ────────────────────────────────────────────────────────

function TrustBelt() {
  const { ref, visible } = useScrollReveal();
  const items = ['EPA Registered Treatments', 'Licensed & Insured', 'Eco-Safe Products', 'Satisfaction Guarantee', 'Same-Day Response'];
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className={`trust-belt${visible ? ' reveal' : ''}`} role="list" aria-label="Key certifications">
      {items.map((item, i) => (
        <span key={item} className="trust-item" role="listitem" style={{ transitionDelay: `${i * 70}ms` }}>
          <svg viewBox="0 0 16 16" fill="currentColor" width="12" height="12" aria-hidden="true">
            <path fillRule="evenodd" d="M16 8A8 8 0 110 8a8 8 0 0116 0zm-3.97-3.03a.75.75 0 00-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 00-1.06 1.06L6.97 11.03a.75.75 0 001.079-.02l3.992-4.99a.75.75 0 00-.01-1.05z" clipRule="evenodd" />
          </svg>
          {item}
        </span>
      ))}
    </div>
  );
}

// ── Services ──────────────────────────────────────────────────────────

function ServiceCard({ s, i }: { s: typeof SERVICES[0]; i: number }) {
  const { ref, visible } = useScrollReveal(0.08);
  return (
    <article
      ref={ref as React.RefObject<HTMLElement>}
      className={`service-card${visible ? ' reveal' : ''}`}
      style={{ '--accent': s.accent, transitionDelay: `${(i % 3) * 90}ms` } as React.CSSProperties}
      role="listitem"
    >
      {s.tag && <span className="service-tag">{s.tag}</span>}
      <div className="service-icon">{s.icon}</div>
      <h3 className="service-title">{s.title}</h3>
      <p className="service-desc">{s.desc}</p>
      <span className="service-link" aria-hidden="true">
        Learn more
        <svg viewBox="0 0 16 16" fill="currentColor" width="13" height="13">
          <path fillRule="evenodd" d="M1 8a.5.5 0 01.5-.5h11.793l-3.147-3.146a.5.5 0 01.708-.708l4 4a.5.5 0 010 .708l-4 4a.5.5 0 01-.708-.708L13.293 8.5H1.5A.5.5 0 011 8z" clipRule="evenodd" />
        </svg>
      </span>
    </article>
  );
}

function ServicesSection() {
  const { ref, visible } = useScrollReveal();
  return (
    <section className="section services-section" id="services" aria-labelledby="services-heading">
      <div className="section-inner">
        <div ref={ref as React.RefObject<HTMLDivElement>} className={`section-header${visible ? ' reveal' : ''}`}>
          <span className="eyebrow">What We Do</span>
          <h2 id="services-heading" className="section-title">Complete Protection.<br />Every Pest.</h2>
          <p className="section-sub">From tiny intruders to large wildlife, we handle every infestation with precision and treatments safe for your family.</p>
        </div>
        <div className="services-grid" role="list">
          {SERVICES.map((s, i) => <ServiceCard key={s.title} s={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}

// ── How It Works ──────────────────────────────────────────────────────

function StepCard({ step, i }: { step: typeof STEPS[0]; i: number }) {
  const { ref, visible } = useScrollReveal(0.2);
  return (
    <article
      ref={ref as React.RefObject<HTMLElement>}
      className={`step-card${visible ? ' reveal' : ''}`}
      style={{ transitionDelay: `${i * 160}ms` }}
      role="listitem"
    >
      <div className="step-num" aria-hidden="true">{step.num}</div>
      <div className="step-icon">{step.icon}</div>
      <h3 className="step-title">{step.title}</h3>
      <p className="step-desc">{step.desc}</p>
    </article>
  );
}

function HowSection() {
  const { ref, visible } = useScrollReveal();
  return (
    <section className="section how-section" id="how-it-works" aria-labelledby="how-heading">
      <div className="section-inner">
        <div ref={ref as React.RefObject<HTMLDivElement>} className={`section-header${visible ? ' reveal' : ''}`}>
          <span className="eyebrow how-eyebrow">Simple Process</span>
          <h2 id="how-heading" className="section-title how-title">Pest-free in 3 steps.</h2>
          <p className="section-sub how-sub">Our streamlined process gets you from call to clear in as little as 24 hours.</p>
        </div>
        <div className="steps-grid" role="list">
          {STEPS.map((s, i) => <StepCard key={s.num} step={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ──────────────────────────────────────────────────────

function TestimonialCard({ t, i }: { t: typeof TESTIMONIALS[0]; i: number }) {
  const { ref, visible } = useScrollReveal(0.1);
  return (
    <article
      ref={ref as React.RefObject<HTMLElement>}
      className={`tcard${visible ? ' reveal' : ''}`}
      style={{ transitionDelay: `${i * 110}ms` }}
      role="listitem"
    >
      <div className="tcard-quote" aria-hidden="true">"</div>
      <div className="stars" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, k) => (
          <svg key={k} viewBox="0 0 20 20" fill="currentColor" width="17" height="17" aria-hidden="true">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <p className="tcard-text">"{t.text}"</p>
      <div className="tcard-author">
        <div className="tcard-avatar" style={{ background: t.bg }} aria-hidden="true">{t.initials}</div>
        <div>
          <div className="tcard-name">{t.name}</div>
          <div className="tcard-role">{t.role}</div>
        </div>
      </div>
    </article>
  );
}

function TestimonialsSection() {
  const { ref, visible } = useScrollReveal();
  return (
    <section className="section testimonials-section" id="testimonials" aria-labelledby="testimonials-heading">
      <div className="section-inner">
        <div ref={ref as React.RefObject<HTMLDivElement>} className={`section-header${visible ? ' reveal' : ''}`}>
          <span className="eyebrow">Real Reviews</span>
          <h2 id="testimonials-heading" className="section-title">What Homeowners Say</h2>
        </div>
        <div className="tcards-grid" role="list">
          {TESTIMONIALS.map((t, i) => <TestimonialCard key={t.name} t={t} i={i} />)}
        </div>
      </div>
    </section>
  );
}

// ── Stats ─────────────────────────────────────────────────────────────

function StatItem({ s, i }: { s: typeof STATS[0]; i: number }) {
  const { ref, value } = useCountUp(s.target);
  const { ref: wrapRef, visible } = useScrollReveal(0.3);
  return (
    <div
      ref={wrapRef as React.RefObject<HTMLDivElement>}
      className={`stat-item${visible ? ' reveal' : ''}`}
      style={{ transitionDelay: `${i * 90}ms` }}
      role="listitem"
    >
      <span ref={ref as React.RefObject<HTMLElement>} className="stat-value">{value}{s.suffix}</span>
      <span className="stat-label">{s.label}</span>
    </div>
  );
}

function StatsSection() {
  return (
    <section className="stats-section" aria-label="Company statistics">
      <div className="stats-inner" role="list">
        {STATS.map((s, i) => <StatItem key={s.label} s={s} i={i} />)}
      </div>
    </section>
  );
}

// ── CTA ───────────────────────────────────────────────────────────────

function CTASection() {
  const { ref, visible } = useScrollReveal(0.2);
  return (
    <section className="cta-section" id="contact" aria-labelledby="cta-heading">
      <div className="cta-deco cta-deco-1" aria-hidden="true">
        <LeafSVG style={{ width: 210, height: 210, color: '#4A7C59' }} v={0} />
      </div>
      <div className="cta-deco cta-deco-2" aria-hidden="true">
        <LeafSVG style={{ width: 150, height: 150, color: '#2D5A3D' }} v={2} />
      </div>
      <div className="cta-deco cta-deco-3" aria-hidden="true">
        <AntSVG style={{ width: 80, height: 80, color: '#F5A623', opacity: 0.2 }} />
      </div>
      <div ref={ref as React.RefObject<HTMLDivElement>} className={`cta-inner${visible ? ' reveal' : ''}`}>
        <span className="eyebrow" style={{ color: '#F5A623' }}>Ready to Start?</span>
        <h2 id="cta-heading" className="cta-title">Your Pest-Free Home<br />is One Call Away.</h2>
        <p className="cta-sub">Schedule your free inspection today. No obligation, no hidden fees — ever.</p>
        <div className="cta-actions">
          <a href="tel:+18005551234" className="btn btn-amber btn-lg">
            <svg viewBox="0 0 20 20" fill="currentColor" width="19" height="19" aria-hidden="true">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            Call (800) 555-1234
          </a>
          <a href="#" className="btn btn-outline-cream btn-lg">Book Online</a>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-mark" aria-hidden="true">
                <svg viewBox="0 0 32 32" fill="none" width="20" height="20">
                  <path d="M16 2 C16 2 5 9 5 19 C5 27 10 31 16 32 C22 31 27 27 27 19 C27 9 16 2 16 2Z" fill="currentColor" />
                  <path d="M11 18 L15 22 L22 14" stroke="#1A3C2A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              PControl
            </div>
            <p>Professional pest and wildlife control protecting Texas homes since 2009. Licensed, insured, and 100% satisfaction guaranteed.</p>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {['Pest Control', 'Rodent Control', 'Wildlife Removal', 'Termite Treatment', 'Bed Bug Removal'].map(s => (
                <li key={s}><a href="#services">{s}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              {['About Us', 'Careers', 'Blog', 'Press'].map(s => (
                <li key={s}><a href="#">{s}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+18005551234">(800) 555-1234</a></li>
              <li><a href="mailto:hello@pcontrol.com">hello@pcontrol.com</a></li>
              <li><a href="#">Find a Location</a></li>
              <li><a href="#">Emergency Line</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PControl. All rights reserved.</span>
          <span className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <WaveDivider from="#FFFBF0" to="#F5A623" />
      <TrustBelt />
      <WaveDivider from="#F5A623" to="#FFFBF0" />
      <ServicesSection />
      <WaveDivider from="#FFFBF0" to="#1A3C2A" />
      <HowSection />
      <WaveDivider from="#1A3C2A" to="#FEF7E8" />
      <TestimonialsSection />
      <WaveDivider from="#FEF7E8" to="#1A3C2A" />
      <StatsSection />
      <WaveDivider from="#1A3C2A" to="#FFFBF0" />
      <CTASection />
      <Footer />
    </>
  );
}
