import React, { useState } from 'react';
import { Leaf, ArrowRight } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import SpeciesCard from '@/components/seedkits/SpeciesCard';

function LogoImage() {
  const [error, setError] = useState(false);
  if (error) return null;
  return (
    <div className="mb-6 w-16 h-16 rounded-sm overflow-hidden border border-border">
      <img
        src="https://images.gofundme.com/w4AesDO_L5ZS49kVJ-gB6P_uY04=/720x405/https://d2g8igdw686xgo.cloudfront.net/101504905_1774396848724305_r.png"
        alt="BRSA"
        className="w-full h-full object-cover"
        onError={() => setError(true)}
      />
    </div>
  );
}

const DEFAULT_SPECIES = [
  { name: 'Little Bluestem',      latin: 'Schizachyrium scoparium',  role: 'One of the most iconic prairie grasses in North America. Turns copper-red in fall and shelters native insects all through winter.' },
  { name: 'Indian Grass',         latin: 'Sorghastrum nutans',        role: 'Tall, feathery grass that adds real structure to a prairie planting. Great for birds looking for seed and cover in colder months.' },
  { name: 'Switchgrass',          latin: 'Panicum virgatum',           role: 'Hardy, deep-rooted native grass that handles Houston wet and dry swings well. Also a host plant for several skipper butterflies.' },
  { name: 'Big Bluestem',         latin: 'Andropogon gerardi',         role: 'The backbone of the original American tallgrass prairie. Supports dozens of native bee species and grows tall enough to create real habitat.' },
  { name: 'Sideoats Grama',       latin: 'Bouteloua curtipendula',     role: "Texas's official state grass. Short, tough, and beautiful. Distinctive oat-like seeds dangle off one side of the stem all summer." },
  { name: 'Black-Eyed Susan',     latin: 'Rudbeckia hirta',            role: 'Bright yellow blooms that native bees absolutely love. One of the easiest wildflowers to establish.' },
  { name: 'Indian Blanket',       latin: 'Gaillardia pulchella',       role: 'Red and yellow blooms all summer long. A Texas roadside classic and a serious nectar source for monarchs and painted ladies.' },
  { name: 'Partridge Pea',        latin: 'Chamaecrista fasciculata',   role: 'A legume that fixes nitrogen in the soil while feeding sulfur butterfly larvae at the same time.' },
  { name: 'Maximilian Sunflower', latin: 'Helianthus maximiliani',     role: 'A towering fall bloomer. Monarch butterflies depend on it during migration.' },
  { name: 'Milkweed',             latin: 'Asclepias spp.',              role: "The monarch butterfly's only larval host plant. Without milkweed, monarchs cannot reproduce." },
  { name: 'Bundleflower',         latin: 'Desmanthus illinoensis',     role: 'Native legume with fluffy round seed heads. Fixes nitrogen, feeds quail, and handles drought without complaint.' },
  { name: 'Purple Coneflower',    latin: 'Echinacea purpurea',         role: 'A pollinator magnet from first bloom through when seed heads feed goldfinches in fall.' },
  { name: 'Goldenrod',            latin: 'Solidago spp.',               role: "Often blamed for allergies — that's ragweed, not goldenrod. Feeds hundreds of native insect species in late summer and fall." },
  { name: 'Coreopsis',            latin: 'Coreopsis tinctoria',        role: 'Fast-spreading annual with golden blooms. Great for filling gaps while perennials establish, and reseeds itself every year.' },
];

export default function SeedKits() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const queryClient = useQueryClient();

  const { data: savedImages = [] } = useQuery({
    queryKey: ['species-images'],
    queryFn: () => base44.entities.SpeciesImage.list(),
  });

  // Build a lookup: species_name -> { img_url, id }
  const imageMap = {};
  savedImages.forEach((r) => {
    imageMap[r.species_name] = { img_url: r.img_url, id: r.id };
  });

  return (
    <div className="pt-28 md:pt-36">
      {/* Header */}
      <section className="max-w-[1100px] mx-auto px-6 md:px-10 pb-14">
        <p className="section-label mb-5">BRSA Native Seed Kit</p>
        <h1 className="font-display text-bark text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.92] mb-8">
          One Kit.<br />
          <span className="text-forest">14 Native<br />Species.</span>
        </h1>
        <p className="text-foreground/75 text-lg md:text-xl leading-relaxed max-w-2xl">
          We put together a seed kit with 14 native plants that actually belong in the Houston area — grasses, wildflowers, and legumes that have been growing here long before St. Augustine took over. Plant them together and you're giving local wildlife something real to work with.
        </p>
      </section>

      {/* Kit visual + CTA */}
      <section className="bg-secondary border-y border-border py-14">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-[4/3] bg-muted border border-border rounded-sm overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&auto=format&fit=crop"
              alt="Native seed packets and plant specimens"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-white/90 border border-border px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-forest">
              BRSA Kit — Gulf Coast Edition
            </div>
          </div>

          <div>
            <LogoImage />
            <h2 className="font-display text-bark text-4xl md:text-5xl leading-tight mb-4">
              Request Your Kit
            </h2>
            <p className="text-foreground/70 leading-relaxed mb-6">
              Our student volunteers hand-assemble every kit and can deliver across the Greater Houston area. A small suggested donation helps us keep making more — but we'll never turn someone away for not being able to give.
            </p>
            <ul className="space-y-2 mb-8 text-sm text-foreground/80">
              <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-forest shrink-0" /> 14 Gulf Coast native species</li>
              <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-forest shrink-0" /> Planting guide included</li>
              <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-forest shrink-0" /> Delivered across Greater Houston</li>
              <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-forest shrink-0" /> Student team available to help plant</li>
            </ul>
            <a
              href="mailto:brsaofficialtexas@gmail.com?subject=Seed Kit Request"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-forest text-white font-mono-tech text-[11px] uppercase tracking-[0.15em] hover:bg-ochre transition-colors rounded-sm"
            >
              Email Us to Request a Kit <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Species grid */}
      <section className="max-w-[1100px] mx-auto px-6 md:px-10 py-16 md:py-24">
        <p className="section-label mb-4">What's inside</p>
        <h2 className="font-display text-bark text-4xl md:text-5xl mb-6">The 14 Species</h2>
        <p className="text-foreground/70 leading-relaxed max-w-2xl mb-12">
          Each plant in the kit pulls its weight. Grasses for structure and bird habitat, wildflowers for pollinators, legumes to fix nitrogen and feed larvae. Nothing in here is filler.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DEFAULT_SPECIES.map((s, i) => {
            const saved = imageMap[s.name];
            return (
              <SpeciesCard
                key={s.name}
                species={s}
                index={i}
                imgUrl={saved?.img_url || ''}
                savedRecordId={saved?.id || null}
                isAdmin={isAdmin}
                onImageSaved={() => queryClient.invalidateQueries({ queryKey: ['species-images'] })}
              />
            );
          })}
        </div>
      </section>

      {/* GoFundMe CTA */}
      <section className="bg-forest text-white">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10 py-14 md:py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/60 mb-2">Support the Mission</p>
            <h3 className="font-display text-3xl md:text-5xl text-white leading-tight">
              Help us fund<br />the next 100 kits
            </h3>
            <p className="mt-4 text-white/75 max-w-md leading-relaxed">
              Every dollar goes straight to seeds, materials, and getting kits into people's hands. No overhead, no salaries — just students doing the work.
            </p>
          </div>
          <a
            href="https://www.gofundme.com/f/restore-the-biodiversity-in-the-greater-houston-community"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-8 py-4 bg-ochre text-white font-mono-tech text-[11px] uppercase tracking-[0.15em] hover:bg-white hover:text-forest transition-colors rounded-sm"
          >
            Donate on GoFundMe <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}