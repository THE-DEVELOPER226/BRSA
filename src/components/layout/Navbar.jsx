import React, { useEffect, useState } from 'react';
// useState used for mobile menu

function LogoImage() {
  return <img src="https://images.gofundme.com/w4AesDO_L5ZS49kVJ-gB6P_uY04=/720x405/https://d2g8igdw686xgo.cloudfront.net/101504905_1774396848724305_r.png" alt="BRSA Logo" className="w-full h-full object-cover" />;
}
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/our-mission', label: 'Our Mission' },
  { to: '/who-we-are', label: 'Who We Are' },
  { to: '/seed-kits', label: 'Seed Kits' },
  { to: '/how-to-help', label: 'How to Help' },
  { to: '/accomplishments', label: 'Accomplishments' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md border-b border-border shadow-sm' : 'bg-white/80 backdrop-blur-sm border-b border-border/50'
      }`}
    >
      <nav className="max-w-[1400px] mx-auto px-6 md:px-10 h-18 flex items-center justify-between py-3">
        {/* Logo / Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          {/* Logo placeholder — swap src once you have the file */}
          <div className="w-10 h-10 bg-secondary border border-border flex items-center justify-center text-forest font-display text-xs rounded-sm overflow-hidden">
            <LogoImage />
          </div>
          <div className="leading-tight">
            <div className="font-display text-[13px] text-bark tracking-tight">Biodiversity Restoration</div>
            <div className="font-display text-[13px] text-forest tracking-tight">Student Association</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative font-mono-tech text-[11px] uppercase tracking-[0.15em] py-1 transition-colors ${
                  isActive ? 'text-forest' : 'text-foreground/70 hover:text-forest'
                } group`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-0.5 bg-forest transition-all duration-300 origin-left ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
          <a
            href="https://www.gofundme.com/f/restore-the-biodiversity-in-the-greater-houston-community"
            target="_blank"
            rel="noreferrer"
            className="font-mono-tech text-[11px] uppercase tracking-[0.15em] px-5 py-2.5 bg-forest text-white hover:bg-ochre transition-colors rounded-sm"
          >
            Donate
          </a>
        </div>

        <button
          className="lg:hidden text-foreground p-1"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-border bg-white">
          <div className="px-6 py-5 flex flex-col gap-4">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `font-mono-tech text-sm uppercase tracking-[0.15em] ${isActive ? 'text-forest' : 'text-foreground/70'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href="https://www.gofundme.com/f/restore-the-biodiversity-in-the-greater-houston-community"
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="font-mono-tech text-sm uppercase tracking-[0.15em] px-5 py-3 bg-forest text-white text-center rounded-sm"
            >
              Donate
            </a>

          </div>
        </div>
      )}
    </header>
  );
}