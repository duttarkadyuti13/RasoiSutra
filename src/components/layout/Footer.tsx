import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark';

type InfoModalType = 'about' | 'contact' | 'privacy' | 'terms' | null;

const INFO_CONTENT: Record<
  Exclude<InfoModalType, null>,
  { title: string; body: string[] }
> = {
  about: {
    title: 'About RasoiSutra',
    body: [
      'RasoiSutra is a Personal Kitchen Intelligence Platform built around everyday cooking decisions — helping households turn the ingredients already sitting in their kitchen into calm, personalised meals.',
      'This web application is an interactive frontend prototype powered by local browser storage and transparent rule-based matching, architected to connect to a FastAPI and PostgreSQL backend in the next stage.',
    ],
  },
  contact: {
    title: 'Contact',
    body: [
      'Questions, culinary ideas, or feedback on the RasoiSutra prototype are welcome.',
      'Write to us at hello@rasoisutra.app once official community channels open. For now, every interaction inside this prototype stays locally in your browser.',
    ],
  },
  privacy: {
    title: 'Privacy Policy (Prototype Notice)',
    body: [
      'This frontend prototype does not transmit your pantry list, preferences, meal plans, or uploaded photos to any external server. All changes are stored solely in your browser’s localStorage.',
      'Clearing site data or clicking "Reset Demo Data" in Preferences permanently removes your saved state.',
    ],
  },
  terms: {
    title: 'Terms & Conditions (Prototype Notice)',
    body: [
      'RasoiSutra is provided as a demonstration interface for kitchen management and recipe discovery. Simulated image detection and local assistant replies are labeled clearly as prototype features.',
      'Always double-check ingredient allergies, safe food handling, and freshness independently before cooking.',
    ],
  },
};

export function Footer() {
  const [modal, setModal] = useState<InfoModalType>(null);

  return (
    <footer className="bg-[#241E1C] text-[#FAF8F4] border-t border-[rgba(250,248,244,0.1)]">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <BrandMark inverted />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CFC8C0]">
              A Personal Kitchen Intelligence Platform connecting your pantry ingredients, regional tastes, and cooking time to make every meal thoughtful and effortless.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[rgba(250,248,244,0.16)] text-[#DDD6CE] transition-colors hover:border-[#F2B749] hover:bg-[rgba(242,183,73,0.08)] hover:text-[#F2B749]"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[rgba(250,248,244,0.16)] text-[#DDD6CE] transition-colors hover:border-[#F2B749] hover:bg-[rgba(242,183,73,0.08)] hover:text-[#F2B749]"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[rgba(250,248,244,0.16)] text-[#DDD6CE] transition-colors hover:border-[#F2B749] hover:bg-[rgba(242,183,73,0.08)] hover:text-[#F2B749]"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <polygon points="10,9 15.5,12 10,15" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-[#F2B749] mb-4">Product</h3>
            <ul className="space-y-2.5 text-sm text-[#DDD6CE]">
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
              <li><Link to="/pantry" className="hover:text-white transition-colors">My Pantry</Link></li>
              <li><Link to="/discover" className="hover:text-white transition-colors">Discover Recipes</Link></li>
              <li><Link to="/planner" className="hover:text-white transition-colors">Meal Planner</Link></li>
              <li><Link to="/assistant" className="hover:text-white transition-colors">Kitchen Assistant</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#F2B749] mb-4">Features</h3>
            <ul className="space-y-2.5 text-sm text-[#DDD6CE]">
              <li><a href="/#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
              <li><Link to="/preferences" className="hover:text-white transition-colors">Cuisine & Spice Setup</Link></li>
              <li><a href="/#faq" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-[#F2B749] mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm text-[#DDD6CE]">
              <li>
                <button type="button" onClick={() => setModal('about')} className="hover:text-white transition-colors cursor-pointer">
                  About
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setModal('contact')} className="hover:text-white transition-colors cursor-pointer">
                  Contact
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setModal('privacy')} className="hover:text-white transition-colors cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setModal('terms')} className="hover:text-white transition-colors cursor-pointer">
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[rgba(250,248,244,0.12)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#BEB6AD]">
          <p>© {new Date().getFullYear()} RasoiSutra. All rights reserved.</p>
          <p>Interactive Frontend Prototype · Data stored locally in your browser</p>
        </div>
      </div>

      {modal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-info-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModal(null);
          }}
        >
          <div className="w-full max-w-md rounded-[18px] bg-[#FAF8F4] text-[#241E1C] p-6 border border-[rgba(36,30,28,0.15)] shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <h3 id="footer-info-title" className="font-display text-2xl font-semibold">
                {INFO_CONTENT[modal].title}
              </h3>
              <button
                type="button"
                onClick={() => setModal(null)}
                aria-label="Close dialog"
                className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-[rgba(36,30,28,0.18)] hover:border-[#C48B1F] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#5A524C]">
              {INFO_CONTENT[modal].body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setModal(null)}
                className="rs-cta-gold px-4 py-2 text-sm rounded-[9px] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
