import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { usePageContent } from '@/hooks/usePageContent';
import EditableText from '@/components/accomplishments/EditableText';

const PILLARS = [
  { key: 'pillar_1', defaultTitle: 'Planting Seed Kits',   defaultBody: 'We hand-assemble native seed kits and bring them to homes and public spaces all over the Greater Houston area. Every yard is a potential patch of prairie. We help people plant them and check back to make sure things are actually taking root.' },
  { key: 'pillar_2', defaultTitle: 'Community Events',     defaultBody: 'We show up where people already are. Events like the Wetland Walkabout at Armand Bayou Nature Center give us a chance to talk to hundreds of neighbors about why native plants matter and hand out seed kits right on the spot. Showing up in person makes a real difference.' },
  { key: 'pillar_3', defaultTitle: 'School Visits',        defaultBody: 'We go into elementary and middle school classrooms and explain why biodiversity matters in plain, honest terms. Fewer native plants means fewer insects, fewer birds, and eventually fewer healthy places for people to live too. We bring real specimens, worksheets, and seeds to give away.' },
  { key: 'pillar_4', defaultTitle: 'Social Media',         defaultBody: 'Our TikTok and Instagram bring native plant science to people who have never heard of a pollinator corridor. We keep it visual, local, and real. Real yards, real students, real results from neighborhoods across Houston.' },
];

export default function OurMission() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const { get, save } = usePageContent('our_mission');

  return (
    <div className="pt-28 md:pt-36">
      {/* The Problem */}
      <section className="max-w-[1100px] mx-auto px-6 md:px-10 pb-16 md:pb-24">
        <h1 className="font-display text-bark text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] mb-10">
          Houston's native<br />
          <span className="text-ochre">ecosystems are</span><br />
          <span className="text-forest">disappearing.</span>
        </h1>

        <div className="max-w-2xl space-y-5 text-foreground/80 leading-relaxed text-lg">
          <EditableText
            as="p"
            value={get('problem_p1', 'Houston sits at the edge of three major ecosystems. Most of it is gone now — replaced by concrete, turf grass, and landscaping that supports almost nothing. Fewer native plants means fewer insects, fewer birds, and a food web that keeps getting thinner.')}
            onSave={(v) => save('problem_p1', v)}
            isAdmin={isAdmin}
            multiline
          />
          <EditableText
            as="p"
            value={get('problem_p2', 'The monarch butterfly has declined over 80% in two decades. Native bees are disappearing quietly. Most people just do not know their yard could actually help. That is the gap we are trying to close.')}
            onSave={(v) => save('problem_p2', v)}
            isAdmin={isAdmin}
            multiline
          />
        </div>
      </section>

      {/* Stats */}
      <section className="bg-forest text-white py-12 mb-16 md:mb-24">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { val: '95%',    label: 'of Gulf Coast prairies lost to development' },
            { val: '80%+',   label: 'decline in monarch butterfly populations' },
            { val: '400+',   label: 'native plant species in the Houston area' },
            { val: '1 yard', label: 'is enough to make a measurable difference' },
          ].map((s) => (
            <div key={s.label}>
              <div className="font-display text-4xl md:text-5xl text-ochre mb-2">{s.val}</div>
              <div className="text-sm text-white/65 leading-tight mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* What We Do */}
      <section className="max-w-[1100px] mx-auto px-6 md:px-10 pb-16 md:pb-24">
        <h2 className="font-display text-bark text-3xl md:text-5xl leading-tight mb-4">What we do</h2>
        <EditableText
          as="p"
          value={get('approach_intro', 'We work across four areas because you cannot just plant things and call it done. You have to change what people think first.')}
          onSave={(v) => save('approach_intro', v)}
          isAdmin={isAdmin}
          multiline
          className="text-foreground/65 text-lg leading-relaxed max-w-2xl mb-12"
        />

        <div className="grid md:grid-cols-2 gap-px bg-border">
          {PILLARS.map((p, i) => (
            <div key={p.key} className="bg-background p-8">
              <div className="text-muted-foreground/50 font-mono-tech text-xs mb-4">{String(i + 1).padStart(2, '0')}</div>
              <EditableText
                as="h3"
                value={get(p.key + '_title', p.defaultTitle)}
                onSave={(v) => save(p.key + '_title', v)}
                isAdmin={isAdmin}
                className="font-display text-bark text-2xl mb-3"
              />
              <EditableText
                as="p"
                value={get(p.key + '_body', p.defaultBody)}
                onSave={(v) => save(p.key + '_body', v)}
                isAdmin={isAdmin}
                multiline
                className="text-foreground/65 leading-relaxed"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Who */}
      <section className="border-t border-border py-14 md:py-20">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center gap-10">
          <div className="flex-1">
            <h3 className="font-display text-bark text-3xl md:text-4xl leading-tight mb-4">
              50 students. No adults running the show.
            </h3>
            <EditableText
              as="p"
              value={get('who_body', 'The Biodiversity Restoration Student Association is a student-run organization registered with the State of Texas. Our members are high school students from across League City and Houston who think the next generation does not have to wait around to do something real.')}
              onSave={(v) => save('who_body', v)}
              isAdmin={isAdmin}
              multiline
              className="text-foreground/65 leading-relaxed max-w-lg"
            />
          </div>
          <a
            href="/who-we-are"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-forest text-white font-mono-tech text-[11px] uppercase tracking-[0.15em] hover:bg-ochre transition-colors rounded-sm"
          >
            Meet the Team <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Donate */}
      <section className="max-w-[1100px] mx-auto px-6 md:px-10 py-16">
        <h3 className="font-display text-bark text-3xl md:text-5xl leading-tight mb-4">Support the mission</h3>
        <EditableText
          as="p"
          value={get('donate_body', 'Every dollar goes directly to seed kits, outreach materials, and student operations. No overhead. Just students doing the work.')}
          onSave={(v) => save('donate_body', v)}
          isAdmin={isAdmin}
          multiline
          className="text-foreground/65 max-w-xl mb-7 leading-relaxed"
        />
        <div className="flex flex-wrap gap-4">
          <a
            href="https://www.gofundme.com/f/restore-the-biodiversity-in-the-greater-houston-community"
            target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-ochre text-white font-mono-tech text-[11px] uppercase tracking-[0.15em] hover:bg-forest transition-colors rounded-sm"
          >
            Donate on GoFundMe <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="/how-to-help"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-forest text-forest font-mono-tech text-[11px] uppercase tracking-[0.15em] hover:bg-forest hover:text-white transition-colors rounded-sm"
          >
            Other Ways to Help
          </a>
        </div>
      </section>
    </div>
  );
}