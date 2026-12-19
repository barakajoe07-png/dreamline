import React from 'react';
import { Home, Printer, HelpCircle, User, MessageCircle } from 'lucide-react';
import { ActiveTab, AppScreen } from '../types/booking';

interface BottomNavProps {
  currentScreen: AppScreen;
  language: 'EN' | 'SW';
  onSelectTab: (tab: ActiveTab) => void;
  onOpenChat: () => void;
}

export function BottomNav({
  currentScreen,
  language,
  onSelectTab,
  onOpenChat,
}: BottomNavProps) {
  const activeTab: ActiveTab =
    currentScreen === 'print-ticket'
      ? 'print-ticket'
      : currentScreen === 'help'
      ? 'help'
      : currentScreen === 'account'
      ? 'account'
      : 'home';

  const tabs: Array<{
    id: ActiveTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'home', label: language === 'EN' ? 'Home' : 'Nyumbani', icon: Home },
    { id: 'print-ticket', label: language === 'EN' ? 'Print Ticket' : 'Tikiti', icon: Printer },
    { id: 'help', label: language === 'EN' ? 'Help' : 'Msaada', icon: HelpCircle },
    { id: 'account', label: language === 'EN' ? 'Account' : 'Akaunti', icon: User },
  ];

  return (
    <>
      {/* Floating Support Chat Button */}
      <button
        type="button"
        onClick={onOpenChat}
        aria-label="Open customer support chat"
        className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 w-12 h-12 rounded-full bg-[#C4312C] hover:bg-[#A52222] text-white shadow-lg flex items-center justify-center transition-transform active:scale-95 cursor-pointer no-print"
      >
        <MessageCircle className="w-6 h-6 fill-white/15" />
      </button>

      {/* Fixed Crimson Bottom Navigation Bar (Mobile) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed bottom-0 left-0 right-0 z-40 bg-[#C4312C] text-white border-t border-[#A52222] md:hidden no-print"
      >
        <div className="grid grid-cols-4 h-16">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-white bg-black/15' : 'text-white/85 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
