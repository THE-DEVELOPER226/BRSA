import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { usePageContent } from '@/hooks/usePageContent';
import EditableText from '@/components/accomplishments/EditableText';

export default function Hero() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const { get, save } = usePageContent('home');

  return (
    <section className="relative min-h-screen w-full overflow-hidden pt-20 bg-background">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 pt-14 md:pt-24">

        <h1 className="font-display text-[clamp(2.8rem,9vw,8rem)] leading-[0.92] mb-8 text-[#0d0c0c]">Restoring Houston's
 Natural Beauty


        </h1>

        <div className="grid md:grid-cols-2 gap-10 items-end">
          <EditableText
            as="p"
            value={get('hero_body', 'We are 50 high school students across the Greater Houston area planting native seed kits, restoring yards one at a time, and showing our neighbors how beautiful true biodiversity is.')}
            onSave={(v) => save('hero_body', v)}
            isAdmin={isAdmin}
            multiline
            className="text-foreground/70 text-lg md:text-xl leading-relaxed" />
          
          <div className="flex flex-wrap gap-3">
            <a href="/our-mission"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-forest text-white font-mono-tech text-[11px] uppercase tracking-[0.15em] hover:bg-ochre transition-colors rounded-sm">
              Our Mission <ArrowRight className="w-4 h-4" />
            </a>
            <a href="/seed-kits"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-forest text-forest font-mono-tech text-[11px] uppercase tracking-[0.15em] hover:bg-forest hover:text-white transition-colors rounded-sm">
              Get a Seed Kit
            </a>
          </div>
        </div>

        {/* Hero image */}
        <div className="mt-14 md:mt-20">
          


          
          
        </div>
      </div>
    </section>);

}