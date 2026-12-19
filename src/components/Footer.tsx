import React from 'react';
import { Mail } from 'lucide-react';
import { AppScreen } from '../types/booking';
import {
  AppStoreBadge,
  DreamlineLogo,
  GooglePlayBadge,
  TravlerLogo,
  VolticLogo,
} from './BrandLogos';

interface FooterProps {
  onNavigate: (screen: AppScreen) => void;
  onOpenInfoModal: (topic: 'about' | 'terms' | 'privacy' | 'contact') => void;
  onShowAppToast: (store: 'Google Play' | 'App Store') => void;
}

export function Footer({ onNavigate, onOpenInfoModal, onShowAppToast }: FooterProps) {
  return (
    <footer className="pb-16 md:pb-0 no-print">
      {/* Blush Pink Partner Strip */}
      <div className="bg-[#F6D6D6] py-8 px-4 text-center">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-4">
          <DreamlineLogo className="h-11 w-auto" />
          <TravlerLogo className="h-8 w-auto" />
          <VolticLogo className="h-14" />

          <div className="mt-1">
            <p className="text-xs font-medium text-slate-800 mb-2.5">Download App</p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <GooglePlayBadge compact onClick={() => onShowAppToast('Google Play')} />
              <AppStoreBadge compact onClick={() => onShowAppToast('App Store')} />
            </div>
          </div>
        </div>
      </div>

      {/* Deep Crimson Footer Links & Socials */}
      <div className="bg-[#A32121] text-white py-6 px-4 text-center">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-4">
          <a
            href="mailto:info@dreamline.co.ke"
            className="inline-flex items-center gap-2 text-sm text-white/95 hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>info@dreamline.co.ke</span>
          </a>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-white/90">
            <button
              type="button"
              onClick={() => onOpenInfoModal('about')}
              className="hover:text-white hover:underline cursor-pointer whitespace-nowrap"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigate('print-ticket')}
              className="hover:text-white hover:underline cursor-pointer whitespace-nowrap"
            >
              Print Ticket
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal('contact')}
              className="hover:text-white hover:underline cursor-pointer whitespace-nowrap"
            >
              Get In Touch
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal('terms')}
              className="hover:text-white hover:underline cursor-pointer whitespace-nowrap"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal('privacy')}
              className="hover:text-white hover:underline cursor-pointer whitespace-nowrap"
            >
              Privacy Policy
            </button>
          </div>

          {/* Social Icons: Facebook, TikTok, Instagram */}
          <div className="flex items-center justify-center gap-5 pt-1">
            <a
              href="#facebook"
              onClick={(e) => {
                e.preventDefault();
                onOpenInfoModal('contact');
              }}
              aria-label="Dreamline on Facebook"
              className="text-white/90 hover:text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            <a
              href="#tiktok"
              onClick={(e) => {
                e.preventDefault();
                onOpenInfoModal('contact');
              }}
              aria-label="Dreamline on TikTok"
              className="text-white/90 hover:text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>
            <a
              href="#instagram"
              onClick={(e) => {
                e.preventDefault();
                onOpenInfoModal('contact');
              }}
              aria-label="Dreamline on Instagram"
              className="text-white/90 hover:text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
