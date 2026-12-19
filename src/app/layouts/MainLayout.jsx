import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import {
  Wrench,
  Menu,
  X,
  Search,
  Sun,
  Moon,
  ChevronDown,
  ArrowRight,
  Youtube,
  Facebook,
  Home,
  LayoutGrid,
  Layers,
  BookOpen,
  User,
} from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { toolList, toolModeLinks, categories } from '../../features/tools/toolRegistry.js';
import { apiRequest } from '../../services/api/client.js';

function BrandMark({ size = 18 }) {
  const currentSlug = location.pathname.startsWith('/tools/')
    ? location.pathname.replace(/^\/tools\//, '').split('/')[0]
    : '';
  const activeToolName =
    toolList.find((t) => t.slug === currentSlug)?.name ||
    toolModeLinks.find((m) => m.slug === currentSlug)?.parentName ||
    '';

  return (
    <span
      className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[9px] bg-gradient-to-br from-[#1d63f0] to-[#0d47d1] text-white shadow-[0_6px_14px_rgba(17,85,230,0.25)]"
      aria-hidden="true"
    >
      <Wrench size={size} strokeWidth={2.2} />
    </span>
  );
}

function isNightTime() {
  const hour = new Date().getHours();
  return hour >= 18 || hour < 6;
}

export default function MainLayout() {
  const [open, setOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileQuery, setMobileQuery] = useState('');
  const [activeTab, setActiveTab] = useState('home');
  const [themeMode, setThemeMode] = useState(() => {
    try {
      return localStorage.getItem('dt_theme_mode') === 'manual' ? 'manual' : 'auto';
    } catch {
      return 'auto';
    }
  });
  const [dark, setDark] = useState(() => {
    try {
      if (localStorage.getItem('dt_theme_mode') === 'manual') {
        return localStorage.getItem('dt_theme') === 'dark';
      }
    } catch {
      // ignore storage errors
    }
    return isNightTime();
  });

  function toggleTheme() {
    setThemeMode('manual');
    setDark((v) => {
      const next = !v;
      try {
        localStorage.setItem('dt_theme_mode', 'manual');
        localStorage.setItem('dt_theme', next ? 'dark' : 'light');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState('');
  const [subBusy, setSubBusy] = useState(false);
  const catRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveTab(location.pathname.startsWith('/tools') ? 'tools' : location.pathname.startsWith('/articles') ? 'guides' : 'more');
    } else if (location.hash === '#categories') {
      setActiveTab('categories');
    } else if (location.hash === '#guides') {
      setActiveTab('guides');
    } else if (location.hash === '#directory' || location.hash === '#tools') {
      setActiveTab('tools');
    } else {
      setActiveTab('home');
    }

    if (location.hash) {
      const targetId = location.hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (themeMode !== 'auto') return;
    const syncWithTime = () => setDark(isNightTime());
    syncWithTime();
    const timer = setInterval(syncWithTime, 60_000);
    return () => clearInterval(timer);
  }, [themeMode]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    document.body.classList.toggle('dark', dark);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#0b1120' : '#1155e6');
    if (themeMode === 'manual') {
      try {
        localStorage.setItem('dt_theme', dark ? 'dark' : 'light');
      } catch {
        // ignore storage errors
      }
    }
  }, [dark, themeMode]);

  useEffect(() => {
    const onClick = (e) => {
      if (catRef.current && !catRef.current.contains(e.target)) setCatOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    const currentSlug = location.pathname.startsWith('/tools/')
    ? location.pathname.replace(/^\/tools\//, '').split('/')[0]
    : '';
  const activeToolName =
    toolList.find((t) => t.slug === currentSlug)?.name ||
    toolModeLinks.find((m) => m.slug === currentSlug)?.parentName ||
    '';

  return () => document.removeEventListener('mousedown', onClick);
  }, []);

  function focusSearch() {
    setOpen(false);
    if (window.innerWidth < 768) {
      setMobileSearchOpen((v) => !v);
      return;
    }
    const input = document.getElementById('hero-tool-search');
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => input.focus(), 180);
    } else {
      navigate('/');
      setTimeout(() => document.getElementById('hero-tool-search')?.focus(), 220);
    }
  }

  const q = mobileQuery.trim().toLowerCase();
  const mobileMatches = q
    ? [
        ...toolModeLinks
          .filter((m) => m.name.toLowerCase().includes(q) || m.searchText.includes(q))
          .slice(0, 4)
          .map((m) => ({
            key: m.key,
            to: m.to,
            label: `${m.name} (${m.parentName})`,
          })),
        ...toolList
          .filter((t) =>
            `${t.name} ${t.category} ${t.description}`.toLowerCase().includes(q),
          )
          .map((t) => ({
            key: t.slug,
            to: `/tools/${t.slug}`,
            label: t.name,
          })),
      ].slice(0, 6)
    : [];

  async function subscribe(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubBusy(true);
    setSubStatus('');
    try {
      await apiRequest('/feedback', {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim(),
          message: `Newsletter signup request from footer: ${email.trim()}`,
        }),
      });
      setSubStatus('Subscribed! Thanks for joining.');
      setEmail('');
    } catch {
      setSubStatus('Thanks! We noted your email.');
      setEmail('');
    } finally {
      setSubBusy(false);
    }
  }

  const currentSlug = location.pathname.startsWith('/tools/')
    ? location.pathname.replace(/^\/tools\//, '').split('/')[0]
    : '';
  const activeToolName =
    toolList.find((t) => t.slug === currentSlug)?.name ||
    toolModeLinks.find((m) => m.slug === currentSlug)?.parentName ||
    '';

  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-[#f9fbff] font-sans text-slate-900 transition-colors duration-300 dark:bg-[#0b1120] dark:text-slate-100">
      <header className="sticky top-0 z-40 h-[60px] w-full border-b border-slate-200/70 bg-white/95 backdrop-blur-md md:h-[70px] dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-full w-full max-w-[1160px] items-center justify-between gap-2 px-3 sm:px-4 lg:gap-4 xl:max-w-[1220px]">
          <Link
            className="inline-flex min-w-0 shrink items-center gap-2 whitespace-nowrap text-[15px] font-extrabold tracking-tight text-slate-900 sm:gap-2.5 sm:text-[18px] dark:text-white"
            to="/"
            onClick={() => setOpen(false)}
          >
            <BrandMark size={17} />
            {activeToolName ? (
              <>
                <span className="truncate md:hidden">{activeToolName}</span>
                <span className="hidden truncate md:inline">
                  DailyTools <span className="text-brand-600 dark:text-blue-400">Hub</span>
                </span>
              </>
            ) : (
              <span className="truncate">
                DailyTools <span className="text-brand-600 dark:text-blue-400">Hub</span>
              </span>
            )}
          </Link>

          <nav
            aria-label="Main navigation"
            className={`${
              open
                ? 'absolute left-0 right-0 top-[60px] flex flex-col items-start gap-3.5 border-b border-slate-200 bg-white px-5 pb-5 pt-3.5 shadow-card dark:border-slate-800 dark:bg-slate-900'
                : 'hidden'
            } md:static md:flex md:flex-row md:items-center md:gap-4 lg:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none text-[13.5px] lg:text-[14px] font-semibold text-slate-800 dark:text-slate-100`}
          >
            <a
              onClick={() => setOpen(false)}
              href="/#tools"
              className="transition hover:text-brand-600 dark:hover:text-blue-400"
            >
              All Tools
            </a>
            <div className="relative" ref={catRef}>
              <button
                type="button"
                aria-expanded={catOpen}
                onClick={() => setCatOpen((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1 py-1 text-[14px] font-semibold transition hover:text-brand-600 dark:hover:text-blue-400"
              >
                Categories <ChevronDown size={15} />
              </button>
              {catOpen && (
                <div
                  role="menu"
                  className="dt-enter absolute -left-4 top-[calc(100%+10px)] z-50 flex min-w-[220px] flex-col gap-0.5 rounded-2xl border border-slate-200 bg-white p-2 shadow-card dark:border-slate-700 dark:bg-slate-900"
                >
                  {categories.map((cat) => (
                    <a
                      key={cat.slug}
                      role="menuitem"
                      href={`/#category-${cat.slug}`}
                      onClick={() => {
                        setCatOpen(false);
                        setOpen(false);
                      }}
                      className="flex items-center justify-between rounded-[9px] px-3 py-2 text-[13.5px] font-semibold text-slate-800 transition hover:bg-brand-50 hover:text-brand-600 dark:text-slate-100 dark:hover:bg-blue-500/15 dark:hover:text-blue-400"
                    >
                      <span>{cat.name}</span>
                      <small className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
                        {cat.count} tools
                      </small>
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a
              onClick={() => setOpen(false)}
              href="/#guides"
              className="transition hover:text-brand-600 dark:hover:text-blue-400"
            >
              Guides
            </a>
            <Link
              onClick={() => setOpen(false)}
              to="/about"
              title="About DailyTools Hub"
              className="transition hover:text-brand-600 dark:hover:text-blue-400"
            >
              About
            </Link>
            <button
              type="button"
              onClick={() => {
                toggleTheme();
                setOpen(false);
              }}
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-slate-700 md:hidden dark:text-slate-200"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
              {dark ? 'Light Mode' : 'Dark Mode'}
            </button>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <a
              href="/#tools"
              className="hidden touch-manipulation items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-b from-[#1b64f2] to-[#0f50d8] px-3.5 py-2 text-[12.5px] font-bold text-white shadow-[0_6px_16px_rgba(17,85,230,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(17,85,230,0.32)] md:inline-flex lg:gap-2 lg:px-[18px] lg:py-2.5 lg:text-[13.5px]"
            >
              Explore Tools <ArrowRight size={14} className="lg:h-[15px] lg:w-[15px]" />
            </a>
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-9 w-9 touch-manipulation items-center justify-center rounded-[10px] border border-slate-200 bg-white text-slate-800 md:hidden dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Search Dropdown (since Hero is hidden on mobile) */}
      {mobileSearchOpen && (
        <div className="dt-enter border-b border-slate-200 bg-white px-3 py-2.5 shadow-soft md:hidden dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 rounded-full border border-[#d9e4f5] bg-slate-50 px-3.5 py-2 dark:border-slate-700 dark:bg-slate-800">
            <Search size={16} className="shrink-0 text-slate-500" />
            <input
              type="search"
              autoFocus
              aria-label="Search tools"
              placeholder="Search tools (EMI, GST, QR)..."
              value={mobileQuery}
              onChange={(e) => setMobileQuery(e.target.value)}
              className="min-w-0 flex-1 bg-transparent text-[13.5px] text-slate-900 outline-none dark:text-white"
            />
            <button
              type="button"
              aria-label="Close search"
              onClick={() => {
                setMobileSearchOpen(false);
                setMobileQuery('');
              }}
              className="text-slate-500 hover:text-slate-800 dark:hover:text-white"
            >
              <X size={17} />
            </button>
          </div>
          {mobileQuery.trim() && (
            <div className="mt-2 flex flex-col gap-1">
              {mobileMatches.length > 0 ? (
                mobileMatches.map((item) => (
                  <Link
                    key={item.key}
                    to={item.to}
                    onClick={() => {
                      setMobileSearchOpen(false);
                      setMobileQuery('');
                    }}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-[13.5px] font-semibold text-slate-800 hover:bg-brand-50 hover:text-brand-600 dark:text-slate-100 dark:hover:bg-blue-500/15"
                  >
                    <span>{item.label}</span>
                    <ArrowRight size={14} className="text-slate-400" />
                  </Link>
                ))
              ) : (
                <p className="px-3 py-2 text-[12.5px] text-slate-500">No tools match “{mobileQuery}”.</p>
              )}
            </div>
          )}
        </div>
      )}

      <main className="w-full min-w-0 flex-1">
        <Outlet />
      </main>

      <footer className="w-full border-t border-[#e1ebfa] bg-[#f1f6ff] pb-[90px] pt-8 md:pb-6 md:pt-11 dark:border-slate-800 dark:bg-[#0d1526]">
        <div className="mx-auto w-full max-w-[1160px] px-3 sm:px-4 xl:max-w-[1220px]">
          <div className="grid grid-cols-2 gap-x-5 gap-y-6 lg:grid-cols-[1.4fr_0.75fr_0.8fr_0.85fr_1.45fr] lg:gap-7">
            <div className="col-span-2 lg:col-span-1">
              <Link
                className="inline-flex items-center gap-2.5 whitespace-nowrap text-[18px] font-extrabold tracking-tight text-slate-900 dark:text-white"
                to="/"
              >
                <BrandMark size={17} />
                <span>
                  DailyTools <span className="text-brand-600 dark:text-blue-400">Hub</span>
                </span>
              </Link>
              <p className="mt-2.5 max-w-[300px] text-[12.5px] leading-relaxed text-slate-500 sm:mt-3 sm:text-[13px] lg:max-w-[240px] dark:text-slate-400">
                A free online tools platform with useful calculators, converters, image tools, text
                utilities and more.
              </p>
            </div>

            <div className="flex flex-col gap-2 text-[13px] text-slate-500 dark:text-slate-400">
              <h4 className="mb-1 text-[14px] font-extrabold text-slate-900 dark:text-white">
                Tools
              </h4>
              <a href="/#directory" className="hover:text-brand-600 dark:hover:text-blue-400">
                All Tools
              </a>
              <a href="/#tools" className="hover:text-brand-600 dark:hover:text-blue-400">
                Popular Tools
              </a>
              <a href="/#categories" className="hover:text-brand-600 dark:hover:text-blue-400">
                New Tools
              </a>
            </div>

            <div className="flex flex-col gap-2 text-[13px] text-slate-500 dark:text-slate-400">
              <h4 className="mb-1 text-[14px] font-extrabold text-slate-900 dark:text-white">
                Categories
              </h4>
              <a
                href="/#category-calculators"
                className="hover:text-brand-600 dark:hover:text-blue-400"
              >
                Calculators
              </a>
              <a
                href="/#category-converters"
                className="hover:text-brand-600 dark:hover:text-blue-400"
              >
                Converters
              </a>
              <a
                href="/#category-image-tools"
                className="hover:text-brand-600 dark:hover:text-blue-400"
              >
                Image Tools
              </a>
              <a
                href="/#category-generators"
                className="hover:text-brand-600 dark:hover:text-blue-400"
              >
                Generators
              </a>
            </div>

            <div className="flex flex-col gap-2 text-[13px] text-slate-500 dark:text-slate-400">
              <h4 className="mb-1 text-[14px] font-extrabold text-slate-900 dark:text-white">
                Company
              </h4>
              <Link
                to="/about"
                title="About DailyTools Hub"
                className="hover:text-brand-600 dark:hover:text-blue-400"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                title="Contact DailyTools Hub"
                className="hover:text-brand-600 dark:hover:text-blue-400"
              >
                Contact Us
              </Link>
              <Link
                to="/privacy"
                title="Privacy Policy"
                className="hover:text-brand-600 dark:hover:text-blue-400"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                title="Terms of Service"
                className="hover:text-brand-600 dark:hover:text-blue-400"
              >
                Terms of Service
              </Link>
              <Link
                to="/disclaimer"
                title="Disclaimer"
                className="hover:text-brand-600 dark:hover:text-blue-400"
              >
                Disclaimer
              </Link>
            </div>

            <div className="min-w-0">
              <h4 className="mb-1.5 text-[14px] font-extrabold text-slate-900 sm:mb-2 dark:text-white">
                Stay Updated
              </h4>
              <p className="mb-2.5 text-[12.5px] text-slate-500 sm:text-[13px] dark:text-slate-400">
                Get new tools and guides in your inbox.
              </p>
              <form className="flex flex-col gap-2 sm:flex-row" onSubmit={subscribe}>
                <input
                  type="email"
                  required
                  aria-label="Email address"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-[38px] min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[12.5px] text-slate-900 outline-none focus:border-blue-500 sm:px-3 sm:text-[13px] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <button
                  type="submit"
                  disabled={subBusy}
                  className="h-[38px] touch-manipulation whitespace-nowrap rounded-lg bg-brand-600 px-3.5 text-[12.5px] font-bold text-white transition hover:bg-brand-700 disabled:opacity-60 sm:px-4 sm:text-[13px]"
                >
                  {subBusy ? '...' : 'Subscribe'}
                </button>
              </form>
              {subStatus && (
                <small className="mt-1.5 block text-[12px] font-semibold text-emerald-600 dark:text-emerald-400">
                  {subStatus}
                </small>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3.5 border-t border-[#dbe6f7] pt-4 text-[12.5px] text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
            <span>© {new Date().getFullYear()} DailyTools Hub. All rights reserved.</span>
            <div className="flex items-center gap-3" aria-label="Social links">
              <a
                href="#top"
                aria-label="YouTube"
                className="grid h-7 w-7 place-items-center rounded-[7px] text-red-600 transition hover:-translate-y-0.5"
              >
                <Youtube size={16} />
              </a>
              <a
                href="#top"
                aria-label="Facebook"
                className="grid h-7 w-7 place-items-center rounded-[7px] text-[#1877f2] transition hover:-translate-y-0.5"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#top"
                aria-label="X"
                className="grid h-7 w-7 place-items-center rounded-[7px] text-slate-900 transition hover:-translate-y-0.5 dark:text-slate-100"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2H21.5l-7.11 8.128L22.75 22h-6.544l-5.125-6.7L5.217 22H1.96l7.605-8.693L1.5 2h6.71l4.632 6.122L18.244 2zm-1.142 18h1.803L7.22 3.896H5.285L17.102 20z" />
                </svg>
              </a>
              <a
                href="#top"
                aria-label="Pinterest"
                className="grid h-7 w-7 place-items-center rounded-[7px] text-[#e60023] transition hover:-translate-y-0.5"
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.19-5.04 1.19-5.04s-.3-.61-.3-1.51c0-1.42.82-2.47 1.85-2.47.87 0 1.29.65 1.29 1.44 0 .88-.56 2.19-.85 3.4-.24 1.02.51 1.85 1.52 1.85 1.83 0 3.23-1.93 3.23-4.71 0-2.46-1.77-4.18-4.29-4.18-2.92 0-4.64 2.19-4.64 4.46 0 .88.34 1.83.76 2.34.08.1.1.19.07.29l-.29 1.18c-.05.19-.15.23-.35.14-1.31-.61-2.13-2.52-2.13-4.06 0-3.3 2.4-6.33 6.91-6.33 3.63 0 6.45 2.59 6.45 6.04 0 3.6-2.27 6.5-5.42 6.5-1.06 0-2.05-.55-2.39-1.2l-.65 2.48c-.24.9-.87 2.04-1.3 2.73.98.3 2.01.47 3.09.47 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile More Sheet */}
      {moreOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="More options">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-slate-900/35 backdrop-blur-[2px]"
            onClick={() => setMoreOpen(false)}
          />
          <div className="dt-enter absolute bottom-[68px] left-3 right-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-card dark:border-slate-700 dark:bg-slate-900">
            <div className="grid grid-cols-2 gap-2 text-[13.5px] font-semibold text-slate-800 dark:text-slate-100">
              <Link
                to="/contact"
                onClick={() => setMoreOpen(false)}
                className="rounded-xl bg-slate-50 px-3.5 py-3 text-center hover:bg-brand-50 hover:text-brand-600 dark:bg-slate-800"
              >
                Contact Us
              </Link>
              <Link
                to="/privacy"
                onClick={() => setMoreOpen(false)}
                className="rounded-xl bg-slate-50 px-3.5 py-3 text-center hover:bg-brand-50 hover:text-brand-600 dark:bg-slate-800"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                onClick={() => setMoreOpen(false)}
                className="rounded-xl bg-slate-50 px-3.5 py-3 text-center hover:bg-brand-50 hover:text-brand-600 dark:bg-slate-800"
              >
                Terms of Use
              </Link>
              <button
                type="button"
                onClick={() => {
                  toggleTheme();
                  setMoreOpen(false);
                }}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-brand-50 px-3.5 py-3 text-brand-600 dark:bg-blue-500/20 dark:text-blue-300"
              >
                {dark ? <Sun size={15} /> : <Moon size={15} />}
                {dark ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-40 grid w-full max-w-full grid-cols-5 border-t border-slate-200/80 bg-white/95 px-1 pb-[max(8px,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-slate-900/95"
      >
        {[
          { id: 'home', label: 'Home', icon: Home, to: '/', isHash: false },
          { id: 'tools', label: 'Tools', icon: LayoutGrid, to: '/#directory', isHash: true },
          { id: 'categories', label: 'Categories', icon: Layers, to: '/#categories', isHash: true },
          { id: 'guides', label: 'Guides', icon: BookOpen, to: '/#guides', isHash: true },
        ].map(({ id, label, icon: Icon, to, isHash }) => {
          const active = activeTab === id && !moreOpen;
          const cls = `flex min-w-0 touch-manipulation flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 py-1.5 text-[10px] font-semibold transition sm:text-[11px] ${
            active
              ? 'bg-[#eaf2ff] text-brand-600 dark:bg-blue-500/20 dark:text-blue-400'
              : 'text-slate-600 dark:text-slate-400'
          }`;
          return isHash ? (
            <a key={id} href={to} onClick={() => { setActiveTab(id); setMoreOpen(false); }} className={cls}>
              <Icon size={19} strokeWidth={active ? 2.3 : 1.9} />
              <span className="max-w-full truncate">{label}</span>
            </a>
          ) : (
            <Link key={id} to={to} onClick={() => { setActiveTab(id); setMoreOpen(false); }} className={cls}>
              <Icon size={19} strokeWidth={active ? 2.3 : 1.9} />
              <span className="max-w-full truncate">{label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setMoreOpen((v) => !v)}
          className={`flex min-w-0 touch-manipulation flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 py-1.5 text-[10px] font-semibold transition sm:text-[11px] ${
            moreOpen || activeTab === 'more'
              ? 'bg-[#eaf2ff] text-brand-600 dark:bg-blue-500/20 dark:text-blue-400'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <User size={19} strokeWidth={moreOpen ? 2.3 : 1.9} />
          <span className="max-w-full truncate">More</span>
        </button>
      </nav>
    </div>
  );
}
