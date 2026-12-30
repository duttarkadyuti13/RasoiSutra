import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  Check,
  Minus,
  Plus,
  Send,
  ShieldCheck,
} from 'lucide-react';

const PANTRY_ITEMS = [
  { id: 'potato', label: 'Potato', qty: '500 g' },
  { id: 'spinach', label: 'Spinach', qty: '1 bunch' },
  { id: 'tomato', label: 'Tomato', qty: '4 pcs' },
];

export function DigitalTwinVisual() {
  const [confirmed, setConfirmed] = useState<Record<string, boolean>>({
    potato: true,
    spinach: true,
    tomato: true,
  });

  const confirmedCount = Object.values(confirmed).filter(Boolean).length;

  const toggleItem = (id: string) => {
    setConfirmed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="relative my-6 flex flex-col items-center">
      {/* Subtle human-in-the-loop confirmation indicator */}
      <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#174D35] border border-[#2D5A4C]/20">
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#174D35] text-white">
          <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
        </span>
        <span className="tabular-nums">{confirmedCount}/3 Confirmed</span>
      </div>

      {/* Editorial pantry shelf & camera scan frame */}
      <div className="relative w-full max-w-[270px] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5">
        <svg
          viewBox="0 0 280 185"
          className="w-full h-auto"
          role="img"
          aria-label="Illustration of a scanned kitchen pantry shelf with glass jars and fresh vegetables"
        >
          {/* Soft botanical backdrop arch */}
          <path
            d="M42 152 C42 66 84 22 140 22 C196 22 238 66 238 152 Z"
            fill="#DCE7DE"
          />

          {/* Subtle camera scan corners */}
          <g stroke="#2D5A4C" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.85">
            <path d="M22 44 V26 H40" />
            <path d="M240 26 H258 V44" />
            <path d="M22 144 V162 H40" />
            <path d="M240 162 H258 V144" />
          </g>

          {/* Upper shelf */}
          <rect x="44" y="92" width="192" height="7" rx="3.5" fill="#2D5A4C" />
          {/* Tall spice jar */}
          <rect x="66" y="42" width="34" height="50" rx="6" fill="#FFFFFF" stroke="#241E1C" strokeWidth="1.6" />
          <rect x="69" y="61" width="28" height="28" rx="3.5" fill="#F2B749" />
          <rect x="70" y="34" width="26" height="8" rx="2.5" fill="#C48B1F" stroke="#241E1C" strokeWidth="1.4" />
          {/* Pulse jar */}
          <rect x="112" y="50" width="36" height="42" rx="6" fill="#FFFFFF" stroke="#241E1C" strokeWidth="1.6" />
          <rect x="115" y="64" width="30" height="25" rx="3.5" fill="#E07A3F" opacity="0.88" />
          <rect x="116" y="42" width="28" height="8" rx="2.5" fill="#2D5A4C" stroke="#241E1C" strokeWidth="1.4" />
          {/* Small herb tin */}
          <rect x="160" y="56" width="52" height="36" rx="5" fill="#174D35" stroke="#241E1C" strokeWidth="1.6" />
          <rect x="170" y="66" width="32" height="14" rx="2" fill="#FBF3DF" />
          <line x1="175" y1="73" x2="197" y2="73" stroke="#174D35" strokeWidth="2" strokeLinecap="round" />

          {/* Lower shelf */}
          <rect x="44" y="152" width="192" height="7" rx="3.5" fill="#241E1C" opacity="0.85" />
          {/* Basket with produce */}
          <path
            d="M58 122 H134 L126 152 H66 Z"
            fill="#D8B878"
            stroke="#241E1C"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <line x1="78" y1="122" x2="82" y2="152" stroke="#241E1C" strokeWidth="1" opacity="0.35" />
          <line x1="96" y1="122" x2="96" y2="152" stroke="#241E1C" strokeWidth="1" opacity="0.35" />
          <line x1="114" y1="122" x2="110" y2="152" stroke="#241E1C" strokeWidth="1" opacity="0.35" />
          {/* Potatoes */}
          <ellipse cx="78" cy="118" rx="13" ry="9" fill="#C89F6C" stroke="#241E1C" strokeWidth="1.4" />
          <ellipse cx="98" cy="115" rx="12" ry="9" fill="#D6B07E" stroke="#241E1C" strokeWidth="1.4" />
          {/* Tomatoes */}
          <circle cx="116" cy="116" r="10.5" fill="#B51F3B" stroke="#241E1C" strokeWidth="1.4" />
          <path d="M116 106 C114 103 119 102 118 106" stroke="#174D35" strokeWidth="1.8" fill="none" strokeLinecap="round" />

          {/* Spinach bundle */}
          <g transform="translate(154, 108)">
            <path d="M14 44 C12 28 6 18 16 10 C28 16 26 30 22 44 Z" fill="#2D5A4C" stroke="#241E1C" strokeWidth="1.4" />
            <path d="M26 44 C26 26 32 14 44 12 C48 24 40 34 32 44 Z" fill="#174D35" stroke="#241E1C" strokeWidth="1.4" />
            <path d="M20 44 C18 30 22 18 30 14 C36 22 32 34 26 44 Z" fill="#3D7864" stroke="#241E1C" strokeWidth="1.4" />
            <path d="M10 38 H38" stroke="#D8B878" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Subtle scan beam */}
          <line x1="36" y1="98" x2="244" y2="98" stroke="#2D5A4C" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.55" />
        </svg>

        {/* Interactive user-confirmed ingredient chips */}
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {PANTRY_ITEMS.map((item) => {
            const isChecked = confirmed[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-pressed={isChecked}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                  isChecked
                    ? 'bg-white text-[#241E1C] border-[#2D5A4C]/35'
                    : 'bg-[#E8EFE9]/60 text-[#6E655F] border-[#6E655F]/25'
                }`}
              >
                <span
                  className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                    isChecked
                      ? 'bg-[#2D5A4C] border-[#2D5A4C] text-white'
                      : 'bg-transparent border-[#6E655F]/45 text-transparent'
                  }`}
                >
                  <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function MatchRankingVisual() {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const progress = 0.95;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4 lg:gap-5 w-full">
      {/* Match score ring */}
      <div className="relative flex flex-col items-center shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
        <div className="relative h-[108px] w-[108px]">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" role="img" aria-label="95 percent example recipe match ring">
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="#FFFFFF"
              stroke="#EAD7D1"
              strokeWidth="10"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#2D5A4C"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
            {/* Warm gold highlight arc segment */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#F2B749"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${circumference * 0.16} ${circumference}`}
              strokeDashoffset={-circumference * 0.74}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-2xl font-bold leading-none text-[#241E1C] tabular-nums">
              95%
            </span>
            <span className="mt-1 text-[10px] font-semibold tracking-wide text-[#2D5A4C]">
              Match
            </span>
          </div>
        </div>
        <span className="mt-1.5 text-[11px] text-[#6E655F]">Example score</span>
      </div>

      {/* Transparent breakdown pill card */}
      <div className="w-full max-w-[205px] rounded-[16px] bg-white/95 border border-[#241E1C]/12 p-3.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5">
        <div className="flex items-center gap-1.5 pb-2.5 mb-2.5 border-b border-[#241E1C]/8 text-[11px] font-semibold text-[#174D35]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Diet & allergy gate passed</span>
        </div>
        <div className="space-y-2 text-[11px]">
          {[
            { label: 'Pantry', val: '5/5 items', width: '100%', color: 'bg-[#2D5A4C]' },
            { label: 'Time fit', val: '22 min', width: '88%', color: 'bg-[#F2B749]' },
            { label: 'Taste', val: 'Mild spice', width: '92%', color: 'bg-[#E07A3F]' },
          ].map((row) => (
            <div key={row.label}>
              <div className="flex items-center justify-between text-[#241E1C] font-medium">
                <span>{row.label}</span>
                <span className="text-[#6E655F] tabular-nums">{row.val}</span>
              </div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-[#F6EAE6] overflow-hidden">
                <div className={`h-full rounded-full ${row.color}`} style={{ width: row.width }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function UseFirstVisual() {
  return (
    <div className="mt-auto pt-4 flex items-end justify-between gap-2">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F2B749]/35 border border-[#C48B1F]/45 px-3 py-1 text-[11px] font-semibold text-[#241E1C] whitespace-nowrap">
        <span className="h-1.5 w-1.5 rounded-full bg-[#B51F3B]" aria-hidden="true" />
        Est. Use Soon
      </div>

      {/* Editorial hourglass & botanical leaf spot illustration */}
      <svg
        viewBox="0 0 120 105"
        className="w-[104px] h-[92px] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-3 group-hover:scale-105"
        role="img"
        aria-label="Illustration of a botanical hourglass highlighting expiring produce"
      >
        {/* Warm sun disc */}
        <circle cx="62" cy="56" r="36" fill="#F2B749" opacity="0.28" />
        {/* Botanical sprigs */}
        <path
          d="M24 88 C28 68 38 56 44 48"
          fill="none"
          stroke="#2D5A4C"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M30 74 C22 70 20 62 28 60 C32 66 32 70 30 74 Z" fill="#2D5A4C" />
        <path d="M36 62 C32 54 36 46 43 49 C44 55 40 60 36 62 Z" fill="#174D35" />

        {/* Calendar page behind hourglass */}
        <rect x="64" y="24" width="42" height="36" rx="5" fill="#FFFFFF" stroke="#241E1C" strokeWidth="1.6" />
        <rect x="64" y="24" width="42" height="10" rx="4" fill="#E07A3F" stroke="#241E1C" strokeWidth="1.6" />
        <line x1="74" y1="20" x2="74" y2="27" stroke="#241E1C" strokeWidth="2" strokeLinecap="round" />
        <line x1="96" y1="20" x2="96" y2="27" stroke="#241E1C" strokeWidth="2" strokeLinecap="round" />
        <text x="85" y="51" textAnchor="middle" fill="#241E1C" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          2d
        </text>

        {/* Hourglass */}
        <g transform="translate(36, 18)">
          <rect x="8" y="8" width="38" height="5" rx="2.5" fill="#241E1C" />
          <rect x="8" y="69" width="38" height="5" rx="2.5" fill="#241E1C" />
          <path
            d="M14 13 C14 30 24 34 27 41 C24 48 14 52 14 69 H40 C40 52 30 48 27 41 C30 34 40 30 40 13 Z"
            fill="#FFFFFF"
            stroke="#241E1C"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Top sand */}
          <path d="M18 24 H36 C34 31 29 34 27 38 C25 34 20 31 18 24 Z" fill="#F2B749" />
          {/* Trickle */}
          <line x1="27" y1="39" x2="27" y2="60" stroke="#D8B878" strokeWidth="1.6" strokeDasharray="2 2" />
          {/* Bottom sand */}
          <path d="M17 69 C19 59 24 57 27 57 C30 57 35 59 37 69 Z" fill="#E07A3F" />
        </g>
      </svg>
    </div>
  );
}

const REGIONS = [
  { name: 'Bengali', tone: 'bg-[#2D5A4C] text-[#FAF8F4]' },
  { name: 'North Indian', tone: 'bg-[#5A6F43] text-[#FAF8F4]' },
  { name: 'South Indian', tone: 'bg-[#7A8B56] text-[#FAF8F4]' },
  { name: 'Punjabi', tone: 'bg-[#174D35] text-[#FAF8F4]' },
];

export function RegionalIntelligenceVisual() {
  return (
    <div className="mb-5">
      {/* Hanging kitchen signpost nod to the reference structure */}
      <div className="flex flex-col items-start">
        <div className="flex gap-14 ml-6" aria-hidden="true">
          <div className="w-[1.5px] h-4 bg-[#6E655F]/45" />
          <div className="w-[1.5px] h-4 bg-[#6E655F]/45" />
        </div>

        <div className="flex flex-wrap gap-2 w-full">
          {REGIONS.map((region, idx) => (
            <span
              key={region.name}
              className={`inline-flex items-center gap-1.5 rounded-[7px] px-2.5 py-1.5 text-[11px] font-semibold tracking-tight transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap ${
                region.tone
              } ${idx % 2 === 0 ? 'group-hover:-translate-y-0.5' : 'group-hover:translate-y-0.5'}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#F2B749]" aria-hidden="true" />
              {region.name}
            </span>
          ))}
        </div>
      </div>

      {/* Compact stylized spice bowl accent */}
      <div className="mt-4 flex items-center gap-3">
        <svg
          viewBox="0 0 88 46"
          className="w-[82px] h-[42px] shrink-0"
          role="img"
          aria-label="Stylized masala spice bowl illustration"
        >
          <path d="M12 24 C12 37 25 42 44 42 C63 42 76 37 76 24 Z" fill="#C48B1F" stroke="#241E1C" strokeWidth="1.6" />
          <ellipse cx="44" cy="24" rx="32" ry="7" fill="#D8B878" stroke="#241E1C" strokeWidth="1.6" />
          {/* Three spice mounds inside bowl */}
          <circle cx="32" cy="22" r="6" fill="#F2B749" />
          <circle cx="44" cy="20" r="6.5" fill="#B51F3B" />
          <circle cx="56" cy="22" r="6" fill="#2D5A4C" />
          {/* Rising aroma curls */}
          <path d="M35 12 C33 8 38 6 36 2" fill="none" stroke="#6E655F" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
          <path d="M50 11 C48 7 53 5 51 1" fill="none" stroke="#6E655F" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
        </svg>
        <p className="text-[11px] leading-snug text-[#6E655F]">
          Knows <span className="font-semibold text-[#241E1C]">dhania / cilantro</span>,{' '}
          <span className="font-semibold text-[#241E1C]">posto</span> &amp; heat profiles
        </p>
      </div>
    </div>
  );
}

export function SmartSwapsVisual() {
  const [servings, setServings] = useState(2);

  return (
    <div className="relative flex items-center justify-center w-full">
      <div className="relative w-full max-w-[330px]">
        <div className="relative">
          {/* Warm editorial circular accent backdrop */}
          <svg
            viewBox="0 0 340 185"
            className="w-full h-auto block"
            role="img"
            aria-label="Illustration of two hands swapping heavy cream for cashew paste with cooking controls"
          >
            <circle cx="170" cy="96" r="78" fill="#E07A3F" opacity="0.22" />
            <circle cx="242" cy="52" r="24" fill="#F2B749" opacity="0.32" />

            {/* Dotted swap arc */}
            <path
              d="M116 44 C146 22 194 22 224 44"
              fill="none"
              stroke="#2D5A4C"
              strokeWidth="2"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />

            {/* Left hand */}
            <g transform="translate(8, 86)">
              <path
                d="M0 44 C16 32 34 26 52 28 L66 32 C72 34 72 44 64 46 L48 48 L36 60 C22 62 10 66 0 68 Z"
                fill="#FFFFFF"
                stroke="#241E1C"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M0 38 L16 34 L22 62 L0 68 Z" fill="#2D5A4C" stroke="#241E1C" strokeWidth="1.4" />
            </g>

            {/* Right hand */}
            <g transform="translate(262, 86)">
              <path
                d="M70 44 C54 32 36 26 18 28 L4 32 C-2 34 -2 44 6 46 L22 48 L34 60 C48 62 60 66 70 68 Z"
                fill="#FFFFFF"
                stroke="#241E1C"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M70 38 L54 34 L48 62 L70 68 Z" fill="#E07A3F" stroke="#241E1C" strokeWidth="1.4" />
            </g>

            {/* Left ingredient card: Cream */}
            <g
              transform="translate(56, 48)"
              className="transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1"
            >
              <rect width="88" height="72" rx="12" fill="#FFFFFF" stroke="#241E1C" strokeWidth="1.6" />
              <circle cx="44" cy="27" r="13" fill="#FBF3DF" stroke="#D8B878" strokeWidth="1.5" />
              <circle cx="44" cy="27" r="7" fill="#FFFFFF" stroke="#241E1C" strokeWidth="1.2" />
              <text x="44" y="54" textAnchor="middle" fill="#6E655F" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                Heavy Cream
              </text>
              <text x="44" y="65" textAnchor="middle" fill="#B51F3B" fontSize="8.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                Missing
              </text>
            </g>

            {/* Right ingredient card: Cashew Paste */}
            <g
              transform="translate(196, 48)"
              className="transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
            >
              <rect width="88" height="72" rx="12" fill="#FFFFFF" stroke="#2D5A4C" strokeWidth="1.8" />
              <circle cx="44" cy="27" r="13" fill="#E8EFE9" stroke="#2D5A4C" strokeWidth="1.5" />
              <path d="M38 26 C38 21 48 20 50 26 C48 31 40 31 38 26 Z" fill="#F2B749" stroke="#241E1C" strokeWidth="1.2" />
              <text x="44" y="54" textAnchor="middle" fill="#241E1C" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Cashew Paste
              </text>
              <text x="44" y="65" textAnchor="middle" fill="#174D35" fontSize="8.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                In pantry
              </text>
            </g>

            {/* Center swap emblem */}
            <circle cx="170" cy="84" r="16" fill="#2D5A4C" stroke="#FFFFFF" strokeWidth="2.5" />
          </svg>

          {/* Centered Lucide swap icon aligned strictly to the SVG emblem */}
          <div
            className="pointer-events-none absolute left-1/2 top-[45.4%] -translate-x-1/2 -translate-y-1/2 text-white"
            aria-hidden="true"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* Trade-off tooltip + working serving scaler */}
        <div className="mt-1 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="rounded-[10px] bg-white/95 border border-[#241E1C]/12 px-2.5 py-1.5 text-[11px] text-[#241E1C]">
            <span className="font-semibold text-[#E07A3F]">Swap note:</span>{' '}
            Nutty &amp; dairy-free
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-[10px] bg-white/95 border border-[#241E1C]/12 px-2 py-1 text-[11px]">
            <span className="text-[#6E655F] font-medium pr-0.5">Serves</span>
            <button
              type="button"
              onClick={() => setServings((s) => Math.max(1, s - 1))}
              aria-label="Decrease servings"
              className="flex h-5 w-5 items-center justify-center rounded-[5px] bg-[#F7ECE3] text-[#241E1C] hover:bg-[#2D5A4C] hover:text-white transition-colors cursor-pointer"
            >
              <Minus className="h-3 w-3" aria-hidden="true" />
            </button>
            <span className="w-4 text-center font-semibold text-[#241E1C] tabular-nums">
              {servings}
            </span>
            <button
              type="button"
              onClick={() => setServings((s) => Math.min(8, s + 1))}
              aria-label="Increase servings"
              className="flex h-5 w-5 items-center justify-center rounded-[5px] bg-[#F7ECE3] text-[#241E1C] hover:bg-[#2D5A4C] hover:text-white transition-colors cursor-pointer"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AssistantPromptVisual() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/assistant');
  };

  return (
    <div className="mt-auto pt-5">
      {/* Subtle decorative kitchen-note line art echoing reference bottom-right visual */}
      <div className="mb-2.5 flex items-center justify-end gap-2 pr-1" aria-hidden="true">
        <svg viewBox="0 0 110 38" className="w-[106px] h-[36px]">
          {/* Tiny globe / spice origin mark */}
          <circle cx="24" cy="20" r="12" fill="none" stroke="#6E655F" strokeWidth="1.2" opacity="0.5" />
          <ellipse cx="24" cy="20" rx="5.5" ry="12" fill="none" stroke="#6E655F" strokeWidth="1.1" opacity="0.5" />
          <line x1="12" y1="20" x2="36" y2="20" stroke="#6E655F" strokeWidth="1.1" opacity="0.5" />
          {/* Tiny ingredient bars */}
          <rect x="48" y="18" width="5" height="14" rx="2" fill="#D8B878" opacity="0.8" />
          <rect x="56" y="11" width="5" height="21" rx="2" fill="#2D5A4C" opacity="0.85" />
          <rect x="64" y="21" width="5" height="11" rx="2" fill="#E07A3F" opacity="0.7" />
          {/* Small chat note bubble */}
          <rect x="78" y="8" width="26" height="18" rx="4" fill="#2D5A4C" />
          <line x1="83" y1="14" x2="99" y2="14" stroke="#FAF8F4" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="83" y1="19" x2="94" y2="19" stroke="#F2B749" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M84 26 L88 31 L90 26 Z" fill="#2D5A4C" />
        </svg>
      </div>

      {/* Grounded interactive assistant prompt bar */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 rounded-[12px] bg-white border-[1.5px] border-[#2D5A4C]/35 p-1.5 pl-3 transition-colors focus-within:border-[#2D5A4C]"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Bengali dinner in 25 mins..."
          aria-label="Ask your kitchen assistant"
          className="w-full min-w-0 bg-transparent text-xs sm:text-[13px] text-[#241E1C] placeholder:text-[#6E655F] focus:outline-none caret-[#2D5A4C]"
        />
        <button
          type="submit"
          aria-label="Open kitchen assistant"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-[#2D5A4C] text-[#FAF8F4] hover:bg-[#174D35] transition-colors cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
