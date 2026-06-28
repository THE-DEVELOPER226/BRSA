import React from 'react';
import { Instagram, Mail, ExternalLink } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-28 border-t border-border bg-secondary">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="section-label mb-4">Get in touch</p>
            <h2 className="font-display text-bark text-4xl md:text-5xl leading-tight mb-5">
              Contact Us
            </h2>
            <p className="text-foreground/70 leading-relaxed mb-8 max-w-md">Want a seed kit? Interested in having us visit your school? Questions or partnership? Reach out and a student on our team will respond within 48 hours.

            </p>
            <a
              href="mailto:brsaofficialtexas@gmail.com" className="inline-flex items-center gap-2 px-7 py-3.5 bg-forest text-white font-mono-tech text-[11px] uppercase tracking-[0.15em] hover:bg-ochre transition-colors rounded-sm">brsaofficialtexas@gmail.com



            </a>
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-border rounded-sm p-6">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">Follow on Instagram</div>
              <a href="https://www.instagram.com/brsa.official" target="_blank" rel="noreferrer"
              className="flex items-center gap-3 text-bark hover:text-forest transition-colors group">
                <Instagram className="w-5 h-5 text-forest" />
                <span className="font-display text-xl">@brsa.official</span>
                <ExternalLink className="w-3.5 h-3.5 ml-auto text-muted-foreground group-hover:text-forest" />
              </a>
            </div>

            <div className="bg-white border border-border rounded-sm p-6">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">Follow on TikTok</div>
              <a href="https://www.tiktok.com/@biodiversityrestoration" target="_blank" rel="noreferrer"
              className="flex items-center gap-3 text-bark hover:text-forest transition-colors group">
                <svg className="w-5 h-5 text-forest shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
                </svg>
                <span className="font-display text-xl">@biodiversityrestoration</span>
                <ExternalLink className="w-3.5 h-3.5 ml-auto text-muted-foreground group-hover:text-forest" />
              </a>
            </div>

            <div className="bg-white border border-border rounded-sm p-6">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">Support us</div>
              <a href="https://www.gofundme.com/f/restore-the-biodiversity-in-the-greater-houston-community" target="_blank" rel="noreferrer"
              className="flex items-center gap-3 text-bark hover:text-forest transition-colors group">
                <span className="font-display text-xl text-ochre">GoFundMe</span>
                <ExternalLink className="w-3.5 h-3.5 ml-auto text-muted-foreground group-hover:text-forest" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>);

}