import React from 'react';
import { Sprout, Droplets, Bug, Trees, Sun, Leaf, ArrowUpRight } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    icon: Trees,
    title: 'Ditch the Lawn',
    subtitle: 'St. Augustine → Native Prairie',
    body: 'Replace thirsty turfgrass with a native groundcover like frogfruit or horseherb. You\'ll cut water use by 60% and feed dozens of pollinator species.',
    species: ['Frogfruit', 'Horseherb', 'Buffalograss'],
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/d4abba8d8_img_32ede22fc77d.png',
  },
  {
    num: '02',
    icon: Bug,
    title: 'Plant for Pollinators',
    subtitle: 'Feed the Monarchs',
    body: 'Houston sits on the monarch migration corridor. Plant native milkweed (not tropical!) alongside nectar sources like blazing star and Gregg\'s mistflower.',
    species: ['Antelope-horns Milkweed', 'Gregg\'s Mistflower', 'Blazing Star'],
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/c4efbdc3d_img_3c1158854589.png',
  },
  {
    num: '03',
    icon: Droplets,
    title: 'Build a Rain Garden',
    subtitle: 'Slow it. Spread it. Sink it.',
    body: 'Capture runoff from your roof in a shallow basin. Gulf Coast yards flood — let the water feed deep-rooted natives instead of rushing into storm drains.',
    species: ['Inland Sea Oats', 'Turk\'s Cap', 'Cardinal Flower'],
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/8a7aea8e6_img_c711adfa6910.png',
  },
  {
    num: '04',
    icon: Sun,
    title: 'Embrace Managed Messiness',
    subtitle: 'Leave the leaves',
    body: 'Dead stems shelter native bees through winter. Leaf litter is a nursery. Stop raking in October — the insects you save are next year\'s birds.',
    species: ['Little Bluestem', 'Big Bluestem', 'Indiangrass'],
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/2bc0d0e31_img_7fb0d17d50d4.png',
  },
  {
    num: '05',
    icon: Leaf,
    title: 'Go Pesticide-Free',
    subtitle: 'Let the system balance itself',
    body: 'Every drop of pesticide kills the pollinators we\'re trying to save. Beneficial insects handle 90% of pest problems — if you let them show up.',
    species: ['Ladybugs', 'Lacewings', 'Native Bees'],
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/7e5dbb4e1_img_9f2ac5d57a45.png',
  },
  {
    num: '06',
    icon: Sprout,
    title: 'Share & Propagate',
    subtitle: 'One yard becomes ten',
    body: 'Collect seeds in the fall. Share with neighbors. Biodiversity corridors need connected yards — a single prairie patch is an island, ten is a highway.',
    species: ['Winecup', 'Indian Blanket', 'Bluebonnet'],
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/27e0bad19_img_8ba8ffa3a1bd.png',
  },
];

export default function FieldGuide() {
  return (
    <div className="pt-32 md:pt-44">
      <section className="pb-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-lime mb-8 flex items-center gap-3">
            <span className="w-8 h-px bg-lime" /> § Field Guide · V.1 · Gulf Coast Edition
          </div>
          <h1 className="font-display uppercase text-oyster text-[clamp(3rem,12vw,10rem)] leading-[0.88]">
            How to<br />
            <span className="text-ochre">rebuild</span> a<br />
            <span className="text-lime">prairie</span>
          </h1>
          <div className="grid grid-cols-12 gap-8 mt-12">
            <p className="col-span-12 md:col-span-6 md:col-start-7 text-oyster/85 text-lg leading-relaxed">
              Six concrete steps, specific to Houston &amp; League City climate, soil, and species. No jargon — just what weʼve learned planting hundreds of yards across the Gulf Coast.
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 space-y-20 md:space-y-32">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const reverse = i % 2 === 1;
            return (
              <article key={step.num} className="grid grid-cols-12 gap-6 md:gap-10 items-center">
                <div className={`col-span-12 md:col-span-6 ${reverse ? 'md:order-2' : ''}`}>
                  <div className="relative aspect-[4/3] overflow-hidden group">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s]"
                    />
                    <div className="absolute top-4 left-4 bg-petrichor/85 border border-ochre px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-ochre">
                      Plate {step.num} · Specimen
                    </div>
                    <div className="absolute bottom-4 right-4 bg-lime text-petrichor px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em]">
                      Zone 9a · Gulf Coast
                    </div>
                  </div>
                </div>

                <div className={`col-span-12 md:col-span-6 ${reverse ? 'md:order-1' : ''}`}>
                  <div className="flex items-start gap-5 mb-6">
                    <div className="font-display text-[clamp(4rem,10vw,8rem)] leading-[0.8] text-ochre">
                      {step.num}
                    </div>
                    <div className="mt-3 p-3 border border-border">
                      <Icon className="w-5 h-5 text-lime" />
                    </div>
                  </div>

                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.3em] text-lime mb-3">
                    {step.subtitle}
                  </div>
                  <h2 className="font-display uppercase text-4xl md:text-5xl text-oyster leading-none">
                    {step.title}
                  </h2>
                  <p className="mt-6 text-oyster/85 leading-relaxed">{step.body}</p>

                  <div className="mt-8 border-t border-border pt-6">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">
                      Recommended Native Species
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {step.species.map((sp) => (
                        <span
                          key={sp}
                          className="font-mono-tech text-[10px] uppercase tracking-[0.15em] text-ochre border border-ochre/40 px-3 py-1.5"
                        >
                          {sp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="border border-ochre/50 p-10 md:p-16 bg-secondary/20 grid grid-cols-12 gap-8 items-center">
            <div className="col-span-12 md:col-span-8">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-lime mb-4">
                Need Help? We'll Plant It For You
              </div>
              <h3 className="font-display uppercase text-oyster text-4xl md:text-6xl leading-[0.9]">
                Request a<br />
                <span className="text-ochre">BRSA Seed Kit</span>
              </h3>
              <p className="mt-6 text-oyster/80 max-w-lg">
                Our student team delivers, plants, and follows up — all for a small donation that supports the next kit.
              </p>
            </div>
            <div className="col-span-12 md:col-span-4 flex md:justify-end">
              <a
                href="/#seed-exchange"
                className="inline-flex items-center gap-3 bg-lime text-petrichor px-8 py-5 font-mono-tech text-xs uppercase tracking-[0.2em] hover:bg-ochre transition-colors"
              >
                Browse Kits <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}