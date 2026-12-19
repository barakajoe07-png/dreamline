import React from 'react';
import { ChevronDown, HelpCircle, Route } from 'lucide-react';
import { ALL_SEO_ROUTES, SEO_FAQ_ITEMS, SeoRouteEntry } from '../utils/seoData';

interface SeoAccordionProps {
  onSelectRoute?: (route: SeoRouteEntry) => void;
}

export function SeoAccordion({ onSelectRoute }: SeoAccordionProps) {
  const handleRouteClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: SeoRouteEntry
  ) => {
    if (!onSelectRoute) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onSelectRoute(route);
  };

  return (
    <section
      aria-label="Booking questions and route directory"
      className="pt-2 space-y-2.5"
    >
      {/* Collapsible Q&A Pill Section — Closed by default */}
      <details
        id="seo-faq-section"
        className="group rounded-2xl border border-slate-200/80 bg-white overflow-hidden"
      >
        <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer select-none px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
            <HelpCircle className="w-3.5 h-3.5 text-[#B92B27] shrink-0" />
            <span>Booking Q&amp;A &amp; Help Guide</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
            <span>{SEO_FAQ_ITEMS.length} answers</span>
            <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-open:rotate-180" />
          </span>
        </summary>

        <div className="px-4 pb-4 pt-1 border-t border-slate-100 space-y-2">
          <p className="text-[11px] text-slate-500 pb-1">
            Quick answers about online bus booking, custom pick-up and drop-off points, seat classes, live departure schedules, luggage, and e-tickets.
          </p>
          {SEO_FAQ_ITEMS.map((item) => (
            <details
              key={item.id}
              id={item.id}
              className="group/item rounded-xl border border-slate-200/70 bg-slate-50/60 overflow-hidden"
            >
              <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer select-none px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs font-semibold text-slate-800 hover:bg-slate-100/70 transition-colors">
                <span>{item.question}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform duration-200 group-open/item:rotate-180" />
              </summary>
              <div className="px-3.5 pb-3 pt-0.5 text-xs leading-relaxed text-slate-600">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </details>

      {/* Collapsible All Routes Directory Pill Section — Closed by default */}
      <details
        id="seo-routes-section"
        className="group rounded-2xl border border-slate-200/80 bg-white overflow-hidden"
      >
        <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer select-none px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
            <Route className="w-3.5 h-3.5 text-[#B92B27] shrink-0" />
            <span>All Bus Routes Directory</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
            <span>{ALL_SEO_ROUTES.length} routes</span>
            <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-open:rotate-180" />
          </span>
        </summary>

        <nav
          aria-label="All Dreamline Express bus routes"
          className="px-4 pb-4 pt-2 border-t border-slate-100"
        >
          <p className="text-[11px] text-slate-500 mb-3">
            Select any route below to check live departure times, seat availability, and fares from KES across Kenya and East Africa.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {ALL_SEO_ROUTES.map((route) => (
              <a
                key={route.slug}
                href={route.path}
                onClick={(e) => handleRouteClick(e, route)}
                title={`${route.origin} to ${route.destination} bus — KES ${route.fare} (${route.duration})`}
                className="inline-flex items-center px-2.5 py-1 rounded-full border border-slate-200 bg-slate-50 hover:bg-[#FDF2F2] hover:border-rose-200 hover:text-[#B92B27] text-[11px] font-medium text-slate-600 transition-colors whitespace-nowrap"
              >
                {route.origin} to {route.destination}
              </a>
            ))}
          </div>
        </nav>
      </details>
    </section>
  );
}
