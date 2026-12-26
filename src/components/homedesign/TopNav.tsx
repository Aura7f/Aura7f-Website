import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function TopNav() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // members-v3 / home-pq (cream canvas) and members-coc (sky canvas) sit on
  // light backgrounds — use light frosted glass there, dark glass elsewhere.
  const isLight =
    location.pathname === '/' ||
    location.pathname === '/home' ||
    location.pathname.startsWith('/members-v3') ||
    location.pathname.startsWith('/members-coc') ||
    location.pathname.startsWith('/home-pq') ||
    location.pathname.startsWith('/newprojects-v3') ||
    location.pathname.startsWith('/about-pq') ||
    location.pathname === '/about' ||
    location.pathname.startsWith('/events-pq');

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleDiscordLogin = (e: React.MouseEvent) => {
    e.preventDefault();
    const DISCORD_CLIENT_ID = import.meta.env.VITE_DISCORD_CLIENT_ID;
    const DISCORD_REDIRECT_URI = import.meta.env.VITE_DISCORD_REDIRECT_URI;

    if (!DISCORD_CLIENT_ID || !DISCORD_REDIRECT_URI) {
      console.error('Discord is not configured yet. Add VITE_DISCORD_CLIENT_ID and VITE_DISCORD_REDIRECT_URI to .env');
      return;
    }
    sessionStorage.setItem('discord_oauth_return_to', `${window.location.pathname}${window.location.search}`);

    const url = new URL('https://discord.com/api/oauth2/authorize');
    url.searchParams.append('client_id', DISCORD_CLIENT_ID);
    url.searchParams.append('redirect_uri', DISCORD_REDIRECT_URI);
    url.searchParams.append('response_type', 'code');
    url.searchParams.append('scope', 'identify email');
    url.searchParams.append('prompt', 'consent');
    window.location.href = url.toString();
  };

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Members', href: '/members-v3' },
    { label: 'Events', href: '/events-pq' },
    { label: 'Projects', href: '/newprojects-v3' },
    { label: 'About', href: '/about' },
  ];

  // HomePq landing renders at `/` and `/home` (alias `/home-pq`).
  const isLinkActive = (href: string) =>
    href === '/'
      ? location.pathname === '/' || location.pathname === '/home' || location.pathname.startsWith('/home-pq')
      : location.pathname.startsWith(href);

  /* sliding pill indicator (desktop track + mobile panel) */
  const activeHref = navLinks.find((l) => isLinkActive(l.href))?.href;
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const mobileLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const [mobilePill, setMobilePill] = useState<{ top: number; height: number } | null>(null);
  const [pillReady, setPillReady] = useState(false);

  useLayoutEffect(() => {
    const el = activeHref ? linkRefs.current[activeHref] : null;
    setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
  }, [activeHref]);

  useLayoutEffect(() => {
    if (!isMobileMenuOpen) return;
    const el = activeHref ? mobileLinkRefs.current[activeHref] : null;
    setMobilePill(el ? { top: el.offsetTop, height: el.offsetHeight } : null);
  }, [activeHref, isMobileMenuOpen]);

  useLayoutEffect(() => {
    if (pill) setPillReady(true);
  }, [pill]);

  useEffect(() => {
    const remeasure = () => {
      const dEl = activeHref ? linkRefs.current[activeHref] : null;
      if (dEl) setPill({ left: dEl.offsetLeft, width: dEl.offsetWidth });
      const mEl = activeHref ? mobileLinkRefs.current[activeHref] : null;
      if (mEl) setMobilePill({ top: mEl.offsetTop, height: mEl.offsetHeight });
    };
    window.addEventListener('resize', remeasure);
    document.fonts?.ready.then(remeasure).catch(() => {});
    return () => window.removeEventListener('resize', remeasure);
  }, [activeHref]);

  const pillTheme = isLight
    ? 'bg-neutral-900 shadow-[0_6px_16px_rgba(28,25,23,0.28)] ring-1 ring-inset ring-black/20'
    : 'bg-[linear-gradient(135deg,rgba(255,255,255,0.38),rgba(255,255,255,0.10)_45%,rgba(255,255,255,0.16))] shadow-[0_8px_24px_rgba(0,0,0,0.35),0_0_20px_rgba(244,208,63,0.25),inset_0_1px_0_rgba(255,255,255,0.55),inset_0_-1px_0_rgba(255,255,255,0.10)] ring-1 ring-inset ring-white/50 backdrop-blur-xl backdrop-saturate-200';

  const linkClass = (isActive: boolean) => {
    const base = 'relative z-10 rounded-full px-4 py-2 text-xs font-black uppercase tracking-widest transition-colors duration-300';
    if (isLight) {
      return `${base} ${
        isActive
          ? 'text-[#f4d03f]'
          : 'text-neutral-600 hover:bg-black/[0.06] hover:text-neutral-900'
      }`;
    }
    return `${base} ${
      isActive
        ? 'text-[#f4d03f]'
        : 'text-white/70 hover:bg-white/10 hover:text-white'
    }`;
  };

  const mobileLinkClass = (isActive: boolean) => {
    const base = 'relative z-10 block rounded-2xl px-4 py-3 text-sm font-black uppercase tracking-widest transition-colors duration-300';
    if (isLight) {
      return `${base} ${
        isActive
          ? 'text-[#f4d03f]'
          : 'text-neutral-700 hover:bg-black/[0.06] hover:text-neutral-900'
      }`;
    }
    return `${base} ${
      isActive
        ? 'text-[#f4d03f]'
        : 'text-white/75 hover:bg-white/10 hover:text-white'
    }`;
  };

  const loginButtonClass =
    'relative z-10 rounded-full bg-gradient-to-b from-[#f7dc6f] to-[#e8c832] px-5 py-2 text-xs font-black uppercase tracking-widest text-black shadow-[0_0_20px_rgba(244,208,63,0.35),inset_0_1px_0_rgba(255,255,255,0.6)] transition-all duration-300 hover:shadow-[0_0_28px_rgba(244,208,63,0.55),inset_0_1px_0_rgba(255,255,255,0.6)] hover:brightness-105 active:scale-95 cursor-pointer';

  const barTheme = isLight
    ? `border-black/10 ${
        isScrolled
          ? 'from-white/75 via-white/60 to-white/45 shadow-[0_16px_50px_rgba(90,75,50,0.22),inset_0_1px_0_rgba(255,255,255,0.85)]'
          : 'from-white/65 via-white/45 to-white/30 shadow-[0_10px_40px_rgba(90,75,50,0.16),inset_0_1px_0_rgba(255,255,255,0.8)]'
      }`
    : `border-white/15 ${
        isScrolled
          ? 'from-white/[0.10] via-black/40 to-black/50 shadow-[0_16px_50px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.18)]'
          : 'from-white/[0.14] via-white/[0.07] to-white/[0.03] shadow-[0_10px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.18)]'
      }`;

  const trackTheme = isLight
    ? 'bg-black/[0.04] ring-black/10'
    : 'bg-black/25 ring-white/10';

  const toggleTheme = isLight
    ? 'bg-black/[0.05] text-neutral-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] ring-black/10 hover:bg-black/10 hover:text-neutral-900'
    : 'bg-white/10 text-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] ring-white/15 hover:bg-white/20 hover:text-white';

  const panelTheme = isLight
    ? 'border-black/10 from-white/85 via-white/75 to-white/65 shadow-[0_20px_60px_rgba(90,75,50,0.25),inset_0_1px_0_rgba(255,255,255,0.8)]'
    : 'border-white/15 from-white/[0.10] via-black/55 to-black/65 shadow-[0_20px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.15)]';

  // Portal to <body> so the nav stays glued to the viewport on every page,
  // regardless of transformed/overflow ancestors in the page tree.
  return createPortal(
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      {/* ------- floating glass bar ------- */}
      <nav
        className={`relative mx-auto flex w-full max-w-7xl items-center justify-between gap-2 overflow-hidden rounded-full border bg-gradient-to-b backdrop-blur-xl backdrop-saturate-150 transition-all duration-500 sm:px-3 ${barTheme} px-3 py-2`}
      >
        {/* top sheen highlight */}
        <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" aria-hidden="true" />

        <Link to="/" className="ml-2 flex shrink-0 items-center gap-2.5 transition-transform duration-300 hover:scale-105 sm:ml-3">
          <img
            src="/navicon.png"
            alt="Aura-7F"
            className="h-12 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]"
          />
          <span className={`text-lg font-black uppercase leading-none tracking-[0.18em] ${isLight ? 'text-neutral-900' : 'text-white'}`}>
            Aura&nbsp;<span className={isLight ? 'text-amber-600' : 'text-[#f4d03f]'}>7F</span>
          </span>
        </Link>

        {/* Desktop Navigation — glass link track */}
        <div className={`relative hidden items-center gap-1 rounded-full p-1 ring-1 ring-inset md:flex ${trackTheme}`}>
          {/* sliding active pill */}
          <span
            aria-hidden="true"
            className={`absolute bottom-1 left-0 top-1 rounded-full transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${pillTheme} ${pill ? 'opacity-100' : 'opacity-0'}`}
            style={{
              ...(pillReady ? {} : { transition: 'none' }),
              transform: pill ? `translateX(${pill.left}px)` : undefined,
              width: pill ? pill.width : 0,
            }}
          />
          {navLinks.map((l) => {
            const isActive = isLinkActive(l.href);
            return (
              <Link
                key={l.label}
                to={l.href}
                ref={(el) => {
                  linkRefs.current[l.href] = el;
                }}
                className={linkClass(isActive)}
              >
                {l.label}
              </Link>
            );
          })}
          <a href="/login-design" onClick={handleDiscordLogin} className={loginButtonClass}>
            Login
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          className={`rounded-full p-2.5 ring-1 ring-inset transition-all duration-300 active:scale-95 md:hidden ${toggleTheme}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu — floating glass panel */}
      {isMobileMenuOpen && (
        <div className={`mx-auto mt-2 w-full max-w-7xl rounded-3xl border bg-gradient-to-b p-3 backdrop-blur-2xl backdrop-saturate-150 md:hidden ${panelTheme}`}>
          <div className="relative flex flex-col gap-1">
            {/* sliding active pill */}
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 rounded-2xl transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${pillTheme} ${mobilePill ? 'opacity-100' : 'opacity-0'}`}
              style={{
                ...(pillReady ? {} : { transition: 'none' }),
                transform: mobilePill ? `translateY(${mobilePill.top}px)` : undefined,
                height: mobilePill ? mobilePill.height : 0,
              }}
            />
            {navLinks.map((l) => {
              const isActive = isLinkActive(l.href);
              return (
                <Link
                  key={l.label}
                  to={l.href}
                  ref={(el) => {
                    mobileLinkRefs.current[l.href] = el;
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={mobileLinkClass(isActive)}
                >
                  {l.label}
                </Link>
              );
            })}
            <a
              href="/login-design"
              onClick={(e) => {
                setIsMobileMenuOpen(false);
                handleDiscordLogin(e);
              }}
              className={`${loginButtonClass} mt-2 block py-3 text-center text-sm`}
            >
              Login
            </a>
          </div>
        </div>
      )}
    </header>,
    document.body,
  );
}
