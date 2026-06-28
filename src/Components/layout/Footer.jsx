import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, ExternalLink } from 'lucide-react';

const NAV_LINKS = [
{ to: '/', label: 'Home' },
{ to: '/our-mission', label: 'Our Mission' },
{ to: '/who-we-are', label: 'Who We Are' },
{ to: '/seed-kits', label: 'Seed Kits' },
{ to: '/how-to-help', label: 'How to Help' },
{ to: '/accomplishments', label: 'Accomplishments' }];


export default function Footer() {
  return (
    <footer className="bg-bark text-cream mt-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-16 pb-8">
        <div className="grid grid-cols-12 gap-y-12 md:gap-10 mb-14">

          {/* Brand / Logo block */}
          <div className="col-span-12 md:col-span-5">
            {/* Logo placeholder */}
            <div className="mb-6 w-20 h-20 rounded-sm overflow-hidden border border-cream/20">
              <img
                src="https://images.gofundme.com/w4AesDO_L5ZS49kVJ-gB6P_uY04=/720x405/https://d2g8igdw686xgo.cloudfront.net/101504905_1774396848724305_r.png"
                alt="BRSA"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="font-display text-xl text-cream leading-tight mb-1">
              Biodiversity Restoration
            </div>
            <div className="font-display text-xl text-ochre leading-tight mb-4">
              Student Association
            </div>
            <p className="text-cream/60 text-sm leading-relaxed max-w-xs">
              Youth-led native habitat restoration across the Greater Houston area. Registered with the State of Texas.
            </p>
            <a
              href="https://www.gofundme.com/f/restore-the-biodiversity-in-the-greater-houston-community"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-ochre text-white font-mono-tech text-[11px] uppercase tracking-[0.15em] hover:bg-forest transition-colors rounded-sm">
              
              Support Us on GoFundMe <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Navigation */}
          <div className="col-span-6 md:col-span-3 md:col-start-7">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-cream/40 mb-4">
              Pages
            </div>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) =>
              <li key={l.to}>
                  <Link to={l.to} className="text-cream/75 hover:text-ochre transition-colors text-sm">
                    {l.label}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="col-span-6 md:col-span-4">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-cream/40 mb-4">
              Connect
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="mailto:brsaofficialtexas@gmail.com" className="flex items-center gap-2 text-cream/75 hover:text-ochre transition-colors">brsaofficialtexas@gmail.com

                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/brsa.official" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-cream/75 hover:text-ochre transition-colors">@brsa.official

                </a>
              </li>
              <li>
                {/* TikTok icon via SVG since lucide doesn't have it */}
                <a href="https://www.tiktok.com/@biodiversityrestoration" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-cream/75 hover:text-ochre transition-colors">@biodiversityrestoration




                </a>
              </li>
              <li className="flex items-center gap-2 text-cream/60">
                <MapPin className="w-4 h-4 shrink-0" /> League City · Houston, TX
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-cream/10 flex flex-col md:flex-row justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.15em] text-cream/40">
          <div>© {new Date().getFullYear()} Biodiversity Restoration Student Association</div>
          <div>Registered with the State of Texas · Youth-Led</div>
        </div>
      </div>
    </footer>);

}