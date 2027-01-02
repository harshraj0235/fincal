"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  Search,
  IndianRupee,
  X,
  ChevronDown,
  Home,
  BookOpen,
  Calculator,
  Wrench,
  TrendingUp,
  Flame,
  Gamepad2,
  Newspaper,
  GraduationCap,
  Building2,
  Coins,
  BarChart3,
  CreditCard,
  Landmark,
  PiggyBank,
  Shield,
  Car,
  Briefcase,
  Heart,
  Brain,
  Banknote,
  FileText,
  DollarSign,
  Building,
  Sun,
  Moon,
  MessageCircle
} from 'lucide-react';
import { SearchBar } from './SearchBar';
import { CALCULATOR_COUNT_LABEL } from '@/lib/siteFacts';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useTranslation } from 'react-i18next';

interface HeaderProps {
  onMenuClick?: () => void;
}

export const Header: React.FC<HeaderProps> = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileSection, setExpandedMobileSection] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const pathname = usePathname() || '';
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initialize dark mode from localStorage (SSR-safe)
  useEffect(() => {
    const stored = localStorage.getItem('moneycal_dark_mode');
    if (stored === 'true') setIsDarkMode(true);
  }, []);

  // Handle dark mode changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('moneycal_dark_mode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('moneycal_dark_mode', 'false');
    }
  }, [isDarkMode]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setExpandedMobileSection(null);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [isMobileMenuOpen]);

  const handleDropdownEnter = (name: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setIsDropdownOpen(name);
  };
  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => setIsDropdownOpen(null), 150);
  };

  const { t } = useTranslation();

  // ── Desktop Navigation Items ──
  const mainNavItems = [
    {
      name: 'Mera MoneyCal', href: '/mera-moneycal', color: 'text-blue-700', hoverBg: 'hover:bg-blue-50', submenu: [
        { name: 'Mera MoneyCal (Apna Page)', href: '/mera-moneycal' },
        { name: 'DA Tracker', href: '/da-tracker' },
        { name: 'PM Kisan Status Hub', href: '/pm-kisan-status' },
        { name: 'Gold Rate Today', href: '/gold-rate' }
      ]
    },
    {
      name: t('nav.calculators', 'Calculators'), href: '/calculators', color: 'text-blue-600', hoverBg: 'hover:bg-blue-50', submenu: [
        { name: 'EMI Calculator', href: '/calculators/emi-calculator' },
        { name: 'SIP Calculator', href: '/calculators/sip-calculator' },
        { name: 'Income Tax', href: '/calculators/income-tax-calculator' },
        { name: 'Salary Calculator', href: '/calculators/ctc-calculator' },
        { name: 'PPF Calculator', href: '/calculators/ppf-calculator' },
        { name: 'GST Calculator', href: '/calculators/gst-calculator' },
        { name: 'All Calculators →', href: '/calculators' }
      ]
    },
    {
      name: 'Guides', href: '/guides', color: 'text-red-600', hoverBg: 'hover:bg-red-50', submenu: [
        { name: 'Aaj ki Finance Khabar', href: '/guides' },
        { name: 'Income Tax', href: '/income-tax' },
        { name: 'Salary & Pay Commission', href: '/salary' },
        { name: 'Loans & EMI', href: '/loans' },
        { name: 'Mutual Funds & SIP', href: '/mutual-funds' },
      ]
    },
    {
      name: 'Sarkari Jobs', href: '/jobs', color: 'text-emerald-600', hoverBg: 'hover:bg-emerald-50', submenu: [
        { name: 'Latest Govt Jobs', href: '/jobs' },
        { name: 'Salary Calculator', href: '/calculators/ctc-calculator' },
        { name: 'Gratuity Calculator', href: '/calculators/gratuity-calculator' },
        { name: 'NPS Calculator', href: '/calculators/nps-calculator' }
      ]
    },
    {
      name: 'Schemes', href: '/schemes', color: 'text-sky-600', hoverBg: 'hover:bg-sky-50', submenu: [
        { name: 'Sarkari Yojana', href: '/schemes' },
        { name: 'Yojana Finder', href: '/schemes-finder' },
        { name: 'Savings Schemes', href: '/savings-schemes' },
        { name: 'Retirement', href: '/retirement' }
      ]
    },
    {
      name: 'Rates', href: '/rates', color: 'text-amber-600', hoverBg: 'hover:bg-amber-50', submenu: [
        { name: 'Aaj ke Rates', href: '/rates' },
        { name: 'Gold Rate Today', href: '/gold-rate' },
        { name: 'Silver Rate Today', href: '/silver-rate' },
        { name: 'IPO Dashboard', href: '/ipo' }
      ]
    },
    {
      name: t('nav.learn', 'Learn'), href: '/learn', color: 'text-violet-600', hoverBg: 'hover:bg-violet-50', submenu: [
        { name: 'Investing & Wealth', href: '/learn/investing' },
        { name: 'Credit Score', href: '/learn/credit-score' },
        { name: 'Taxation', href: '/learn/taxation' },
        { name: 'Insurance', href: '/learn/insurance' },
        { name: 'Money Management', href: '/learn/money-management' },
        { name: 'All Learn Topics →', href: '/learn' }
      ]
    }
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const toggleMobileSection = (id: string) => {
    setExpandedMobileSection(expandedMobileSection === id ? null : id);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${isScrolled
        ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800'
        : 'bg-white dark:bg-gray-900 border-b border-gray-50 dark:border-gray-800'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 flex-shrink-0" aria-label="MoneyCal.in Home">
            <img src="/logo.svg" alt="MoneyCal logo" width={36} height={36} className="w-9 h-9 rounded-xl shadow-sm" />
            <div>
              <span className="block text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                MoneyCal
              </span>
            </div>
          </Link>

          {/* Trending pill — logo ke paas (Harsh, 3 Jan 2027) */}
          <Link
            href="/trending/"
            aria-label="Aaj trending — sona bhav, DA, PM Kisan aur viral tools"
            className="flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-2.5 py-1.5 text-[12px] font-black text-white shadow-sm transition hover:from-red-700 hover:to-orange-600 sm:px-3 sm:text-[13px]"
          >
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Trending</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-2 flex-shrink-0">
            {mainNavItems.map((item) => {
              const hasSubmenu = item.submenu && item.submenu.length > 0;
              const itemColor = (item as any).color;
              const itemHoverBg = (item as any).hoverBg;

              return (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => hasSubmenu && handleDropdownEnter(item.name)}
                  onMouseLeave={handleDropdownLeave}
                >
                  <Link
                    href={item.href}
                    className={`px-4 py-2 rounded-lg text-[14px] font-bold transition-all duration-150 whitespace-nowrap ${isActive(item.href)
                      ? `${itemColor} bg-blue-50/50 dark:bg-gray-800`
                      : `text-gray-700 dark:text-gray-200 hover:${itemColor} ${itemHoverBg} dark:hover:bg-gray-800`
                      }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <span>{item.name}</span>
                      {hasSubmenu && <ChevronDown className="w-4 h-4 opacity-50" />}
                    </span>
                  </Link>

                  {/* Desktop Dropdown */}
                  <>
                    {hasSubmenu && isDropdownOpen === item.name && (
                      <div
                        className={`mc-fade absolute top-full left-0 mt-1 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 
                          ${item.name === 'Learn' ? 'w-[420px] grid grid-cols-2 gap-0' 
                          : (item.name === 'Calculators' || item.name === 'Tools') ? 'w-[380px] grid grid-cols-2 gap-0'
                          : 'w-56'}`}
                        onMouseEnter={() => handleDropdownEnter(item.name)}
                        onMouseLeave={handleDropdownLeave}
                      >
                        {item.submenu?.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            onClick={() => setIsDropdownOpen(null)}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                </div>
              );
            })}
          </nav>

          {/* Desktop Search */}
          {pathname !== '/' && (
            <div className="hidden lg:flex flex-1 justify-center px-6">
              <div className="w-full max-w-xl">
                <SearchBar variant="compact" dropdownMode="overlay" />
              </div>
            </div>
          )}

          {/* Right Side */}
          <div className="flex items-center space-x-2 flex-shrink-0">
            <a
              href="https://whatsapp.com/channel/0029Va4h1t39Gv7TgnHsR31j"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MoneyCal WhatsApp Channel join karo"
              className="flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-2 text-sm font-black text-slate-950 shadow-sm transition hover:bg-[#1ebe5b] sm:px-4"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span className="hidden min-[420px]:inline">WhatsApp</span>
              <span>Join</span>
            </a>

            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors rounded-full hover:bg-gray-50 dark:hover:bg-gray-800"
              aria-label="Toggle dark mode"
              title="Toggle dark mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <LanguageSwitcher className="hidden sm:flex" />

            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors lg:hidden"
              aria-label="Search"
            >
              <Search className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>

            <button
              onClick={() => { 
                const next = !isMobileMenuOpen;
                setIsMobileMenuOpen(next); 
                if (!next) setExpandedMobileSection(null); 
              }}
              onTouchEnd={(e) => { 
                e.preventDefault(); 
                const next = !isMobileMenuOpen;
                setIsMobileMenuOpen(next); 
                if (!next) setExpandedMobileSection(null); 
              }}
              className="xl:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              ) : (
                <Menu className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Section strip — one-tap sections (re-architecture Phase 1) */}
      <nav aria-label="MoneyCal sections" className="border-t border-gray-100 dark:border-gray-800">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-3 py-1.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[
            ['Sona-Chandi', '/rates/sona-bhav/'],
            ['Salary-DA', '/da-tracker/'],
            ['PM Kisan', '/pm-kisan-status/'],
            ['Bank/Finance', '/guides/?cat=bank'],
            ['Small Business', '/guides/?cat=business'],
            ['Naukri', '/jobs/'],
            ['IPO', '/ipo/'],
            ['Technology', '/technology/'],
            ['Calculator', '/calculators/'],
            ['Guides', '/guides/'],
          ].map(([label, href]) => (
            <Link key={href + label} href={href} className="whitespace-nowrap rounded-full px-3 py-1 text-[13px] font-bold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700 dark:text-gray-200 dark:hover:bg-gray-800">
              {label}
            </Link>
          ))}
          <span aria-hidden="true" className="mx-1 h-4 w-px shrink-0 self-center bg-gray-200 dark:bg-gray-700" />
          {[
            ['YouTube', 'https://youtube.com/@moneycalindia'],
            ['Instagram', 'https://www.instagram.com/moneycal.in/'],
            ['Pinterest', 'https://in.pinterest.com/moneycalin/'],
            ['Quora', 'https://moneycal.quora.com/'],
            ['X', 'https://x.com/moneycalindia'],
          ].map(([label, href]) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={`MoneyCal on ${label}`} className="whitespace-nowrap rounded-full bg-blue-50 px-3 py-1 text-[13px] font-bold text-blue-700 transition hover:bg-blue-100 dark:bg-gray-800 dark:text-blue-300">
              {label} ↗
            </a>
          ))}
        </div>
      </nav>

      {/* Search Overlay */}
      <>
        {isSearchOpen && (
          <div
            className="mc-fade bg-white border-t border-gray-100 shadow-lg"
          >
            <div className="max-w-5xl mx-auto px-4 py-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm font-semibold text-gray-900">Search MoneyCal</p>
                  <p className="text-xs text-gray-500">Tools, calculators, news, blog, and more.</p>
                </div>
                <button onClick={() => setIsSearchOpen(false)} className="p-2 rounded-full hover:bg-gray-100" aria-label="Close search">
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>
              <SearchBar onClose={() => setIsSearchOpen(false)} />
            </div>
          </div>
        )}
      </>

      {/* ═══════════════════════════════════════════════ */}
      {/* PREMIUM MOBILE NAVIGATION                      */}
      {/* ═══════════════════════════════════════════════ */}
      <>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <div
              className="mc-fade fixed inset-0 bg-black/40 backdrop-blur-sm z-40 xl:hidden"
              style={{ touchAction: 'manipulation' }}
              onClick={() => { setIsMobileMenuOpen(false); setExpandedMobileSection(null); }}
              onTouchEnd={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); setExpandedMobileSection(null); }}
            />

            {/* Slide-in Panel */}
            <div
              className="mc-slide fixed left-0 top-16 h-[calc(100vh-4rem)] w-full max-w-[340px] bg-white z-50 xl:hidden shadow-2xl flex flex-col"
            >
              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto overscroll-contain" style={{ WebkitOverflowScrolling: 'touch' }}>
                <div className="p-4 space-y-1">

                  {/* Close Button inside panel */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-gray-900">Menu</span>
                    <button
                      onClick={() => { setIsMobileMenuOpen(false); setExpandedMobileSection(null); }}
                      onTouchEnd={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); setExpandedMobileSection(null); }}
                      className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                      aria-label="Close menu"
                    >
                      <X className="w-5 h-5 text-gray-500" />
                    </button>
                  </div>
                  
                  <div className="mb-4 px-2">
                    <LanguageSwitcher className="w-full justify-center py-2" />
                  </div>

                  {/* Home Link */}
                  <Link
                    href="/"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${pathname === '/' ? 'bg-blue-50 text-blue-600' : 'text-gray-800 hover:bg-gray-50'
                      }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${pathname === '/' ? 'bg-blue-100' : 'bg-gray-100'
                      }`}>
                      <Home className="w-4 h-4" />
                    </div>
                    Home
                  </Link>

                  {/* Topic hubs */}
                  <p className="px-3 pt-2 pb-1 text-xs font-bold uppercase tracking-wide text-gray-400">Sections</p>
                  <div className="grid grid-cols-2 gap-1 px-1 pb-2">
                    {[
                      { name: 'Mera MoneyCal', href: '/mera-moneycal/' },
                      { name: 'DA Tracker', href: '/da-tracker/' },
                      { name: 'PM Kisan Status', href: '/pm-kisan-status/' },
                      { name: 'Calculators', href: '/calculators/' },
                      { name: 'Guides / Khabar', href: '/guides/' },
                      { name: 'Sarkari Jobs', href: '/jobs/' },
                      { name: 'Schemes / Yojana', href: '/schemes/' },
                      { name: 'Rates / Bhav', href: '/rates/' },
                      { name: 'Learn', href: '/learn/' },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${pathname.startsWith(item.href.slice(0, -1)) ? 'bg-emerald-50 text-emerald-700' : 'text-gray-700 hover:bg-gray-50'}`}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                  <div className="h-px bg-gray-100 my-2" />

                  {/* Games Link */}
                  <Link
                    href="/games"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${pathname.startsWith('/games') ? 'bg-purple-50 text-purple-600' : 'text-gray-800 hover:bg-gray-50'
                      }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${pathname.startsWith('/games') ? 'bg-purple-100' : 'bg-gray-100'
                      }`}>
                      <Gamepad2 className="w-4 h-4" />
                    </div>
                    Games <span className="ml-auto text-xs font-bold px-2 py-0.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full">New</span>
                  </Link>

                  {/* Divider */}
                  <div className="h-px bg-gray-100 my-2" />

                  {/* ── CALCULATORS (Expandable) ── */}
                  <div>
                    <button
                      onClick={() => toggleMobileSection('calculators')}
                      className={`w-full flex items-center justify-between px-3 py-3 rounded-xl text-sm font-medium transition-all ${isActive('/calculators') ? 'bg-blue-50 text-blue-600' : 'text-gray-800 hover:bg-gray-50'
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isActive('/calculators') ? 'bg-blue-100' : 'bg-orange-50'
                          }`}>
                          <Calculator className={`w-4 h-4 ${isActive('/calculators') ? 'text-blue-600' : 'text-orange-600'}`} />
                        </div>
                        Calculators
                      </div>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${expandedMobileSection === 'calculators' ? 'rotate-180' : ''
                        }`} />
                    </button>
                    <>
                      {expandedMobileSection === 'calculators' && (
                        <div
                          className="mc-fade overflow-hidden"
                        >
                          <div className="pl-5 pr-2 py-2 space-y-0.5">
                            {[
                              { name: 'EMI Calculator', href: '/calculators/emi-calculator' },
                              { name: 'SIP Calculator', href: '/calculators/sip-calculator' },
                              { name: 'Income Tax', href: '/calculators/income-tax-calculator' },
                              { name: 'PPF Calculator', href: '/calculators/ppf-calculator' },
                              { name: 'FD Calculator', href: '/calculators/fd-calculator' },
                              { name: 'Home Loan', href: '/calculators/home-loan-calculator' },
                            ].map(item => (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`block px-3 py-2 rounded-lg text-sm transition-colors ${pathname === item.href ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                  }`}
                              >
                                {item.name}
                              </Link>
                            ))}
                            <Link
                              href="/calculators"
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block px-3 py-2 rounded-lg text-sm font-semibold text-blue-600 hover:bg-blue-50 transition-colors"
                            >
                              All Calculators →
                            </Link>
                          </div>
                        </div>
                      )}
                    </>
                  </div>

                  {/* ── TOOLS (Expandable) ── */}
                  <div>
                    <button
                      onClick={() => toggleMobileSection('tools')}
                      className={`w-full flex items-center justify-between px-3 py-3 rounded-xl text-sm font-medium transition-all ${isActive('/tools') || isActive('/finance-tools') || isActive('/tax-tools') || isActive('/gst-tools')
                        ? 'bg-blue-50 text-blue-600' : 'text-gray-800 hover:bg-gray-50'
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-50">
                          <Wrench className="w-4 h-4 text-purple-600" />
                        </div>
                        Tools
                      </div>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${expandedMobileSection === 'tools' ? 'rotate-180' : ''
                        }`} />
                    </button>
                    <>
                      {expandedMobileSection === 'tools' && (
                        <div
                          className="mc-fade overflow-hidden"
                        >
                          <div className="pl-5 pr-2 py-2 space-y-0.5">
                            {[
                              { name: 'Finance Tools', href: '/finance-tools' },
                              { name: 'Tax Tools', href: '/tax-tools' },
                              { name: 'GST Tools', href: '/gst-tools' },
                              { name: 'Loan Tools', href: '/loan-tools' },
                              { name: 'Insurance Tools', href: '/insurance-tools' },
                              { name: 'Bank Tools', href: '/bank-tools' },
                              { name: 'Excel Tools', href: '/excel-tools-page' },
                            ].map(item => (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`block px-3 py-2 rounded-lg text-sm transition-colors ${isActive(item.href) ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                  }`}
                              >
                                {item.name}
                              </Link>
                            ))}
                            <Link
                              href="/tools"
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block px-3 py-2 rounded-lg text-sm font-semibold text-blue-600 hover:bg-blue-50 transition-colors"
                            >
                              All {CALCULATOR_COUNT_LABEL} Tools →
                            </Link>
                          </div>
                        </div>
                      )}
                    </>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gray-100 my-2" />

                  {/* ── EXPLORE SECTION (Direct Links) ── */}
                  <p className="px-3 pt-2 pb-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Explore</p>

                  {[
                    { name: 'IPO Dashboard', href: '/ipo', icon: TrendingUp, color: 'bg-green-50 text-green-600', badge: 'Live' },
                    { name: 'Gold Rate Today', href: '/gold-rate', icon: Coins, color: 'bg-yellow-50 text-yellow-600' },
                    { name: 'Silver Rate Today', href: '/silver-rate', icon: Coins, color: 'bg-gray-100 text-gray-600' },
                    { name: 'Stock Market', href: '/stock-market', icon: BarChart3, color: 'bg-indigo-50 text-indigo-600' },
                    { name: 'Crypto Market', href: '/crypto', icon: DollarSign, color: 'bg-amber-50 text-amber-600' },
                  ].map(item => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive(item.href) ? 'bg-blue-50 text-blue-600' : 'text-gray-800 hover:bg-gray-50'
                          }`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.color.split(' ')[0]}`}>
                          <Icon className={`w-4 h-4 ${item.color.split(' ')[1]}`} />
                        </div>
                        <span className="flex-1">{item.name}</span>
                        {item.badge && (
                          <span className="px-2 py-0.5 text-[10px] font-bold bg-green-100 text-green-700 rounded-full animate-pulse">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}

                  {/* Divider */}
                  <div className="h-px bg-gray-100 my-2" />

                  {/* ── LEARN (Expandable) ── */}
                  <div>
                    <button
                      onClick={() => toggleMobileSection('learn')}
                      className={`w-full flex items-center justify-between px-3 py-3 rounded-xl text-sm font-medium transition-all ${isActive('/learn') ? 'bg-blue-50 text-blue-600' : 'text-gray-800 hover:bg-gray-50'
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isActive('/learn') ? 'bg-blue-100' : 'bg-violet-50'
                          }`}>
                          <GraduationCap className={`w-4 h-4 ${isActive('/learn') ? 'text-blue-600' : 'text-violet-600'}`} />
                        </div>
                        Learn
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-medium text-violet-600 bg-violet-50 px-2 py-0.5 rounded-full">18 topics</span>
                        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${expandedMobileSection === 'learn' ? 'rotate-180' : ''
                          }`} />
                      </div>
                    </button>
                    <>
                      {expandedMobileSection === 'learn' && (
                        <div
                          className="mc-fade overflow-hidden"
                        >
                          <div className="pl-3 pr-2 py-2 grid grid-cols-2 gap-1">
                            {[
                              { name: 'Personal Loans', href: '/learn/personal-loans', icon: Banknote },
                              { name: 'Home Loans', href: '/learn/home-loans', icon: Building },
                              { name: 'Credit Score', href: '/learn/credit-score', icon: CreditCard },
                              { name: 'Credit Cards', href: '/learn/credit-cards', icon: CreditCard },
                              { name: 'Education Loans', href: '/learn/education-loans', icon: GraduationCap },
                              { name: 'Investing', href: '/learn/investing', icon: TrendingUp },
                              { name: 'Savings Bank', href: '/learn/savings-bank', icon: PiggyBank },
                              { name: 'Insurance', href: '/learn/insurance', icon: Shield },
                              { name: 'Taxation', href: '/learn/taxation', icon: FileText },
                              { name: 'Gold Loans', href: '/learn/gold-loans', icon: Coins },
                              { name: 'Vehicle Loans', href: '/learn/vehicle-loans', icon: Car },
                              { name: 'Business Loans', href: '/learn/business-loans', icon: Briefcase },
                              { name: 'Money Mgmt', href: '/learn/money-management', icon: IndianRupee },
                              { name: 'Advanced', href: '/learn/advanced', icon: Brain },
                              { name: 'Behavioural', href: '/learn/behavioural', icon: Heart },
                              { name: 'FinTech', href: '/learn/fintech', icon: Landmark },
                              { name: 'Business', href: '/learn/business', icon: Building2 },
                            ].map(item => {
                              const Icon = item.icon;
                              return (
                                <Link
                                  key={item.name}
                                  href={item.href}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs transition-colors ${isActive(item.href) ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`}
                                >
                                  <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                                  <span className="truncate">{item.name}</span>
                                </Link>
                              );
                            })}
                          </div>
                          <div className="px-3 pb-2">
                            <Link
                              href="/learn"
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block px-3 py-2 rounded-lg text-sm font-semibold text-violet-600 hover:bg-violet-50 transition-colors text-center"
                            >
                              All Learn Topics →
                            </Link>
                          </div>
                        </div>
                      )}
                    </>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gray-100 my-2" />

                  {/* ── CONTENT SECTION ── */}
                  <p className="px-3 pt-2 pb-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Content</p>

                  {[
                    { name: 'Guides / Khabar', href: '/guides', icon: BookOpen, color: 'bg-blue-50 text-blue-600' },
                    { name: 'Sarkari Jobs', href: '/jobs', icon: Briefcase, color: 'bg-emerald-50 text-emerald-600' },
                    { name: 'Schemes / Yojana', href: '/schemes', icon: Building2, color: 'bg-sky-50 text-sky-600' },
                    { name: 'Rates / Bhav', href: '/rates', icon: TrendingUp, color: 'bg-amber-50 text-amber-600' },
                    { name: 'Financial Education', href: '/financial-education', icon: GraduationCap, color: 'bg-indigo-50 text-indigo-600' },
                  ].map(item => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive(item.href) ? 'bg-blue-50 text-blue-600' : 'text-gray-800 hover:bg-gray-50'
                          }`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.color.split(' ')[0]}`}>
                          <Icon className={`w-4 h-4 ${item.color.split(' ')[1]}`} />
                        </div>
                        {item.name}
                      </Link>
                    );
                  })}

                </div>
              </div>

              {/* Fixed Bottom Bar */}
              <div className="flex-shrink-0 border-t border-gray-100 bg-gray-50/80 p-3">
                <Link
                  href="/about-us"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-center text-xs text-gray-500 hover:text-gray-700 transition-colors"
                >
                  About MoneyCal.in · Privacy · Terms
                </Link>
              </div>
            </div>
          </>
        )}
      </>
    </header>
  );
};

export default Header;
