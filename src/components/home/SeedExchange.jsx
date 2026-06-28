import React from 'react';
import { ArrowUpRight, Leaf, Sprout, MapPin } from 'lucide-react';

const KITS = [
  {
    code: 'SK-01',
    name: 'Pollinator Prairie',
    species: '7 Native Species',
    price: '$18',
    desc: 'Black-eyed Susan, Indian blanket, milkweed & more — built for monarchs & native bees.',
  },
  {
    code: 'SK-02',
    name: 'Gulf Coast Bluebonnet',
    species: '4 Native Species',
    price: '$14',
    desc: 'Classic Texas spring bloom mix including Gulf Coast bluebonnet & winecup.',
  },
  {
    code: 'SK-03',
    name: 'Shade & Soil Builder',
    species: '6 Native Species',
    price: '$18',
    desc: 'For patchy yards with oak canopy — frogfruit, inland sea oats, Turk\'s cap.',
  },
];

export default function SeedExchange() {
  return (
    <section id="seed-exchange" className="py-24 md:py-36 relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8 items-end mb-16">
          <div className="col-span-12 md:col-span-7">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-lime mb-6 flex items-center gap-3">
              <span className="w-8 h-px bg-lime" /> § 02 · The Seed Exchange
            </div>
            <h2 className="font-display uppercase text-oyster text-[clamp(2.5rem,8vw,6.5rem)] leading-[0.9]">
              Biological<br />
              <span className="text-ochre">Technology</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4 md:col-start-9">
            <p className="text-oyster/80">
              Each kit is hand-assembled by our student volunteers. We deliver, plant, and track — turning
              Houston-area lawns into living corridors for pollinators.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden group">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/0751ddb55_img_4b278968bb12.png"
                alt="Native Texas seeds on textured paper"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-petrichor/90 border border-ochre px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-ochre">
                Macro · Seed Atlas
              </div>
            </div>
            <div className="mt-6 border border-border p-6 bg-secondary/20">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-lime mt-1 shrink-0" />
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-lime">Planting Map · Live</div>
                  <div className="font-display text-3xl text-oyster mt-1">213 Yards</div>
                  <div className="text-sm text-muted-foreground">restored across League City &amp; Clear Lake</div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-7 flex flex-col gap-5">
            {KITS.map((kit, i) => (
              <div
                key={kit.code}
                className="group relative border border-border p-6 md:p-8 hover:border-ochre transition-all duration-500 bg-card"
              >
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-12 md:col-span-2">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      {kit.code}
                    </div>
                    <div className="font-display text-4xl text-lime mt-1">0{i + 1}</div>
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <h3 className="font-display uppercase text-2xl md:text-3xl text-oyster group-hover:text-ochre transition-colors">
                      {kit.name}
                    </h3>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1 flex items-center gap-2">
                      <Sprout className="w-3 h-3" /> {kit.species}
                    </div>
                    <p className="text-sm text-oyster/70 mt-3 max-w-sm">{kit.desc}</p>
                  </div>
                  <div className="col-span-12 md:col-span-4 flex md:flex-col items-center md:items-end justify-between md:justify-center gap-4">
                    <div className="font-display text-3xl text-oyster">{kit.price}</div>
                    <a
                      href={`mailto:contact@brsa.org?subject=Seed Kit Request: ${kit.name}`}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-lime text-petrichor font-mono-tech text-[10px] uppercase tracking-[0.2em] hover:bg-ochre transition-colors"
                    >
                      Request <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
                <Leaf className="absolute top-4 right-4 w-4 h-4 text-ochre/20 group-hover:text-ochre transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}