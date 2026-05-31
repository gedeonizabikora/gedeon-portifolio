import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Terminal, ShieldAlert } from 'lucide-react';
import { logClickEvent } from '../utils/analytics.js';

interface HeaderProps {
  activeSection: string;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onNavigate: (sectionId: string) => void;
  authorized: boolean;
  onLogout: () => void;
  onOpenAuth: () => void;
}

export default function Header({
  activeSection,
  isDarkMode,
  toggleDarkMode,
  onNavigate,
  authorized,
  onLogout,
  onOpenAuth
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: '#home' },
    { name: 'About', id: '#about' },
    { name: 'Skills', id: '#skills' },
    { name: 'Services', id: '#services' },
    { name: 'Projects', id: '#projects' },
    { name: 'Experience', id: '#experience' },
    { name: 'Testimonials', id: '#testimonials' },
    { name: 'Contact', id: '#contact' },
  ];

  const handleLinkClick = (id: string, name: string) => {
    logClickEvent(`nav-link-${id.replace('#', '')}`, name);
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? isDarkMode
            ? 'bg-slate-950/75 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/20 py-3'
            : 'bg-white/85 backdrop-blur-md border-b border-slate-200 shadow-lg shadow-slate-100/50 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <button
            onClick={() => handleLinkClick('#home', 'Logo Home')}
            className="flex items-center space-x-2 bg-transparent border-0 cursor-pointer text-left focus:outline-none group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:rotate-12 transition-transform duration-300">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className={`font-mono font-bold text-lg leading-none tracking-tight group-hover:text-cyan-500 transition-colors ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                gedeon.dev
              </span>
              <span className={`font-mono text-[10px] tracking-[0.25em] uppercase leading-none mt-1 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              }`}>
                Full Stack
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id, link.name)}
                  className={`px-3 py-2 rounded-xl text-sm font-mono tracking-tight transition-all duration-200 cursor-pointer ${
                    isActive
                      ? isDarkMode
                        ? 'text-cyan-400 bg-cyan-950/30 font-medium border border-cyan-500/20'
                        : 'text-cyan-600 bg-cyan-50 border border-cyan-200 font-semibold'
                      : isDarkMode
                        ? 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                        : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-transparent'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </div>

          {/* Action Tools */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => {
                logClickEvent('theme-toggle', 'Toggle Theme');
                toggleDarkMode();
              }}
              className={`p-2 rounded-xl border transition-all cursor-pointer shadow-sm ${
                isDarkMode 
                  ? 'bg-slate-900 border-white/10 text-slate-300 hover:text-white hover:bg-slate-800' 
                  : 'bg-white border-slate-200 text-slate-705 hover:text-slate-900 hover:bg-slate-50'
              }`}
              aria-label="Toggle visual theme"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-sky-400" />}
            </button>

            {authorized ? (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    logClickEvent('nav-dashboard-button', 'Open Dashboard');
                    onNavigate('#dashboard');
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 hover:brightness-110 shadow-lg shadow-emerald-500/10 cursor-pointer transition-all border-0"
                >
                  Dashboard
                </button>
                <button
                  onClick={onLogout}
                  className={`px-3 py-2 rounded-xl text-xs font-mono cursor-pointer transition-all ${
                    isDarkMode 
                      ? 'border border-rose-500/20 text-rose-400 hover:bg-rose-500/10' 
                      : 'border border-rose-300 text-rose-600 hover:bg-rose-50'
                  }`}
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  logClickEvent('nav-auth-open', 'Open Auth Modal');
                  onOpenAuth();
                }}
                className={`px-4 py-2 rounded-xl text-xs font-mono cursor-pointer transition-all flex items-center space-x-1.5 ${
                  isDarkMode
                    ? 'border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/15'
                    : 'border border-cyan-500/50 text-cyan-600 hover:bg-cyan-50'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Console Login</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Hamburguer Toggle */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => {
                logClickEvent('mobile-theme-toggle', 'Toggle Theme Mobile');
                toggleDarkMode();
              }}
              className={`p-2 rounded-xl transition-all cursor-pointer ${
                isDarkMode ? 'bg-slate-900 text-slate-300 hover:text-white' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-sky-400" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-xl focus:outline-none transition-all cursor-pointer ${
                isDarkMode ? 'bg-slate-900 text-slate-300 hover:text-white' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden fixed top-20 left-4 right-4 backdrop-blur-xl border rounded-2xl shadow-2xl p-4 transition-all duration-300 z-40 transform ${
          mobileMenuOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-4 pointer-events-none'
        } ${
          isDarkMode ? 'bg-slate-950/95 border-white/5' : 'bg-white/95 border-slate-200'
        }`}
      >
        <div className="flex flex-col space-y-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id, link.name)}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-mono transition-all ${
                  isActive
                    ? isDarkMode
                      ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-500/20'
                      : 'text-cyan-600 bg-cyan-50 border border-cyan-200'
                    : isDarkMode
                      ? 'text-slate-300 hover:text-white hover:bg-white/5'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </button>
            );
          })}
          <div className={`h-px my-2 ${isDarkMode ? 'bg-white/5' : 'bg-slate-200'}`}></div>
          {authorized ? (
            <div className="flex flex-col space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate('#dashboard');
                }}
                className="w-full text-center py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 rounded-xl font-mono text-sm font-semibold hover:brightness-110 shadow-lg shadow-emerald-500/10"
              >
                Go to Dashboard
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLogout();
                }}
                className={`w-full text-center py-3 rounded-xl font-mono text-sm ${
                  isDarkMode ? 'border border-rose-500/20 text-rose-400 hover:bg-rose-500/5' : 'border border-rose-300 text-rose-600 hover:bg-rose-50'
                }`}
              >
                Logout Account
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth();
              }}
              className={`w-full text-center py-3 rounded-xl font-mono text-sm ${
                isDarkMode ? 'border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10' : 'border border-cyan-500/50 text-cyan-600 hover:bg-cyan-50'
              }`}
            >
              Backend Console Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
