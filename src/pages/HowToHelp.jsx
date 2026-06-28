import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { usePageContent } from '@/hooks/usePageContent';
import EditableText from '@/components/accomplishments/EditableText';

const ACTIONS = [
  { number: '01', key: 'action_1', defaultTitle: 'Donate',                                  defaultBody: "We are a completely student-run organization with no outside funding other than donations. What you give goes toward buying seeds, printing planting guides, showing up to community events, and keeping this whole thing going. Nothing gets wasted. All of it goes through our GoFundMe directly into BRSA operations.", cta: { label: 'Donate on GoFundMe', href: 'https://www.gofundme.com/f/restore-the-biodiversity-in-the-greater-houston-community', external: true } },
  { number: '02', key: 'action_2', defaultTitle: 'Spread the Word',                          defaultBody: "Honestly, the biggest thing holding native plant adoption back is just people not knowing about it. If you pick up something useful from our page, share it with someone. We post real, local content on TikTok and Instagram. If you are a teacher or know one, reach out and we will come do a classroom visit.", cta: { label: 'Follow Us on Instagram', href: 'https://www.instagram.com/brsa.official', external: true } },
  { number: '03', key: 'action_3', defaultTitle: 'Replace Some Lawn with Natives',           defaultBody: "You do not need to tear up your whole yard. A 4x4 patch of native groundcover is a start. Swap out traditional turfgrass for low-growing natives like frogfruit, horseherb, or buffalograss. They need way less water, no fertilizer, and they actually feed pollinators all season long. Grab a BRSA seed kit and just try it.", cta: { label: 'Get a Seed Kit', href: '/seed-kits' } },
  { number: '04', key: 'action_4', defaultTitle: 'Stop Using Pesticides',                    defaultBody: "Pesticides do not just kill the bad bugs. They kill everything they touch, including the native bees and beetles that pollinate your plants and feed the birds in your yard. Herbicides wipe out wildflowers before they even get a chance. Try organic alternatives, and where you can, just let the weedy natives grow in your beds.", cta: null },
  { number: '05', key: 'action_5', defaultTitle: 'Leave the Leaves',                         defaultBody: "Dead leaves are where hundreds of native bee species spend the winter. Hollow stems shelter solitary wasps. When we rake and bag everything in the fall, we are destroying the nursery for next year's pollinators. Just leave the leaf litter in your beds through winter and hold off on cutting stems back until late spring.", cta: null },
  { number: '06', key: 'action_6', defaultTitle: 'Plant for the Full Season',                defaultBody: "Native pollinators need food from early spring to late fall. Look up which natives bloom in each season for Zone 9a and make sure your yard has something going in each window. Bluebonnets in spring, black-eyed Susans in summer, mistflower in fall. That unbroken chain of bloom is what pollinators depend on.", cta: null },
  { number: '07', key: 'action_7', defaultTitle: 'Create a Brush Pile or Habitat Corner',   defaultBody: "A pile of branches, some loose rocks, or a small log tucked into the corner of your yard gives native bees, lizards, and toads somewhere to live. And those critters eat the pests that destroy your garden. Biodiversity is self-reinforcing: more habitat means more predators, which means a more balanced yard with fewer problems.", cta: null },
];

export default function HowToHelp() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const { get, save } = usePageContent('how_to_help');

  return (
    <div className="pt-28 md:pt-36">
      {/* Header */}
      <section className="max-w-[1100px] mx-auto px-6 md:px-10 pb-12">
        <h1 className="font-display text-bark text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] mb-8">
          How can<br />
          <span className="text-forest">you help?</span>
        </h1>
        <EditableText
          as="p"
          value={get('intro', 'You do not need land, expertise, or a lot of money to actually make a difference. Here are seven real things any Houston-area resident can do right now to support local biodiversity.')}
          onSave={(v) => save('intro', v)}
          isAdmin={isAdmin}
          multiline
          className="text-foreground/70 text-lg md:text-xl leading-relaxed max-w-2xl"
        />
      </section>

      {/* Actions */}
      <section className="max-w-[1100px] mx-auto px-6 md:px-10 pb-20">
        <div className="divide-y divide-border border-t border-b border-border">
          {ACTIONS.map((a) => (
            <div key={a.number} className="py-8 flex gap-6 md:gap-10">
              <div className="font-mono-tech text-xs text-muted-foreground/50 pt-1 w-6 shrink-0">{a.number}</div>
              <div className="flex-1 min-w-0">
                <EditableText
                  as="h3"
                  value={get(a.key + '_title', a.defaultTitle)}
                  onSave={(v) => save(a.key + '_title', v)}
                  isAdmin={isAdmin}
                  className="font-display text-bark text-xl md:text-2xl leading-tight mb-3"
                />
                <EditableText
                  as="p"
                  value={get(a.key + '_body', a.defaultBody)}
                  onSave={(v) => save(a.key + '_body', v)}
                  isAdmin={isAdmin}
                  multiline
                  className="text-foreground/65 leading-relaxed"
                />
                {a.cta && (
                  <a
                    href={a.cta.href}
                    target={a.cta.external ? '_blank' : undefined}
                    rel={a.cta.external ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-forest text-white font-mono-tech text-[11px] uppercase tracking-[0.15em] hover:bg-ochre transition-colors rounded-sm"
                  >
                    {a.cta.label}
                    {a.cta.external ? <ExternalLink className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Social */}
      <section className="border-t border-border py-14">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <EditableText
            as="h2"
            value={get('social_heading', 'Follow what we are doing.')}
            onSave={(v) => save('social_heading', v)}
            isAdmin={isAdmin}
            className="font-display text-bark text-3xl md:text-4xl leading-tight mb-6"
          />
          <div className="flex flex-wrap gap-3">
            <a href="https://www.instagram.com/brsa.official" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-foreground/70 text-sm hover:border-bark hover:text-bark transition-colors rounded-sm">
              Instagram
            </a>
            <a href="https://www.tiktok.com/@biodiversityrestoration" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-foreground/70 text-sm hover:border-bark hover:text-bark transition-colors rounded-sm">
              TikTok
            </a>
            <a href="mailto:brsaofficialtexas@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-foreground/70 text-sm hover:border-bark hover:text-bark transition-colors rounded-sm">
              Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}