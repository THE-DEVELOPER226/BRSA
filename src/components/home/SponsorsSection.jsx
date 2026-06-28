import React from 'react';
import { ArrowRight } from 'lucide-react';

const PARTNERS = [
{ name: 'Manvel Express', website: 'https://www.manvelexpress.com/', logo_url: 'https://www.manvelexpress.com/img/logonew.png' }];


export default function SponsorsSection() {
  return (
    <section id="sponsors" className="py-20 md:py-28 border-t border-border">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="section-label mb-3">Sponsors</p>
            <h2 className="font-display text-bark text-4xl md:text-5xl leading-tight">Our Sponsors</h2>
          </div>
          <a
            href="mailto:brsaofficialtexas@gmail.com?subject=Sponsorship Inquiry"
            className="inline-flex items-center gap-2 px-6 py-3 border border-forest text-forest font-mono-tech text-[11px] uppercase tracking-[0.15em] hover:bg-forest hover:text-white transition-colors rounded-sm shrink-0">BECOME A SPONSOR


          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border rounded-sm overflow-hidden">
          {PARTNERS.map((s) =>
          <a
            key={s.name}
            href={s.website}
            target="_blank"
            rel="noreferrer"
            className="group bg-white flex items-center justify-center p-8 hover:bg-secondary transition-colors"
            title={s.name}>
            
              {s.logo_url ?
            <img
              src={s.logo_url}
              alt={s.name}
              className="max-h-14 w-auto object-contain opacity-60 group-hover:opacity-100 transition-opacity" /> :


            <div className="font-display text-lg text-muted-foreground group-hover:text-bark transition-colors text-center">
                  {s.name}
                </div>
            }
            </a>
          )}
        </div>
      </div>
    </section>);

}