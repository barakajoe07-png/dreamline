import React, { useState } from 'react';
import { Menu, X, Home, Printer, HelpCircle, User, Info, FileText, Shield, Phone } from 'lucide-react';
import { AppScreen } from '../types/booking';
import { DreamlineLogo, KenyaFlagCircle, UkFlagCircle } from './BrandLogos';

interface HeaderProps {
  currentScreen: AppScreen;
  language: 'EN' | 'SW';
  onToggleLanguage: () => void;
  onNavigate: (screen: AppScreen) => void;
  onOpenInfoModal: (topic: 'about' | 'terms' | 'privacy' | 'contact') => void;
}

export function Header({
  currentScreen,
  language,
  onToggleLanguage,
  onNavigate,
  onOpenInfoModal,
}: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems: Array<{ label: string; screen: AppScreen }> = [
    { label: language === 'EN' ? 'Book Bus' : 'Agiza Basi', screen: 'home' },
    { label: language === 'EN' ? 'Print Ticket' : 'Chapisha Tikiti', screen: 'print-ticket' },
    { label: language === 'EN' ? 'Help' : 'Msaada', screen: 'help' },
    { label: language === 'EN' ? 'Account' : 'Akaunti', screen: 'account' },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 bg-white border-b border-slate-100 no-print">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-14 md:h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B92B27] rounded-md cursor-pointer shrink-0"
            aria-label="Dreamline Express Home"
          >
            <DreamlineLogo className="h-9 md:h-10 w-auto" />
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700"
          >
            {navItems.map((item) => {
              const active =
                currentScreen === item.screen ||
                (item.screen === 'home' &&
                  (currentScreen === 'results' || currentScreen === 'passenger-info'));
              return (
                <button
                  key={item.screen}
                  type="button"
                  onClick={() => onNavigate(item.screen)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#C4312C] text-[#C4312C] font-semibold'
                      : 'border-transparent hover:text-[#C4312C]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Language Flag + Circular Crimson Menu Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleLanguage}
              aria-label={`Switch language (current ${language === 'EN' ? 'English' : 'Kiswahili'})`}
              title={language === 'EN' ? 'English (Tap for Kiswahili)' : 'Kiswahili (Tap for English)'}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {language === 'EN' ? (
                <UkFlagCircle className="w-7 h-7" />
              ) : (
                <KenyaFlagCircle className="w-7 h-7" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="w-10 h-10 rounded-full bg-[#C4312C] hover:bg-[#A52222] text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end no-print">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
            onClick={() => setDrawerOpen(false)}
          />
          <aside
            aria-label="Menu drawer"
            className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col justify-between z-10"
          >
            <div>
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <DreamlineLogo className="h-8 w-auto" />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-3 space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('home');
                    setDrawerOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-medium text-slate-800 hover:bg-[#FDF2F2] hover:text-[#B92B27] transition-colors cursor-pointer"
                >
                  <Home className="w-4 h-4" />
                  <span>{language === 'EN' ? 'Home & Search Bus' : 'Nyumbani & Tafuta Basi'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('print-ticket');
                    setDrawerOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-medium text-slate-800 hover:bg-[#FDF2F2] hover:text-[#B92B27] transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>{language === 'EN' ? 'Print Ticket' : 'Chapisha Tikiti'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('help');
                    setDrawerOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-medium text-slate-800 hover:bg-[#FDF2F2] hover:text-[#B92B27] transition-colors cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>{language === 'EN' ? 'Help & Terminals' : 'Msaada & Vituo'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('account');
                    setDrawerOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-medium text-slate-800 hover:bg-[#FDF2F2] hover:text-[#B92B27] transition-colors cursor-pointer"
                >
                  <User className="w-4 h-4" />
                  <span>{language === 'EN' ? 'My Account' : 'Akaunti Yangu'}</span>
                </button>

                <hr className="my-2 border-slate-100" />

                <button
                  type="button"
                  onClick={() => {
                    onOpenInfoModal('about');
                    setDrawerOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-left text-sm text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  <Info className="w-4 h-4" />
                  <span>About Dreamline</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenInfoModal('terms');
                    setDrawerOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-left text-sm text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Terms & Conditions</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenInfoModal('privacy');
                    setDrawerOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-left text-sm text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  <Shield className="w-4 h-4" />
                  <span>Privacy Policy</span>
                </button>
              </div>
            </div>

            <div className="p-4 bg-[#FDF2F2] border-t border-rose-100">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B92B27]">
                <Phone className="w-3.5 h-3.5" />
                <span>24/7 Booking Desk: 0712 003 333</span>
              </div>
              <p className="text-[11px] text-slate-600 mt-1">info@dreamline.co.ke</p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
