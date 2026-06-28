import React from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import EditableText from '@/components/accomplishments/EditableText';
import EditablePhotoBlock from '@/components/accomplishments/EditablePhotoBlock';

/* ─── Default content ──────────────────────────────────────────── */
const DEFAULT_STATS = [
  { key: 'members',      value: '50+',   label: 'Student Members',      sub: 'across Greater Houston & League City' },
  { key: 'social_views', value: '100K+', label: 'Social Media Views',   sub: 'across Instagram & TikTok' },
  { key: 'events',       value: '10+',   label: 'Events Participated',  sub: 'in the Greater Houston community' },
];

const DEFAULT_PAGE = {
  key: 'page_header',
  title: 'Our Accomplishments',
  body: "We're a student organization, and we've made a real dent. Here's a look at what we've built, who we've reached, and what we've done out in the field.",
};

const DEFAULT_WALKABOUT = {
  key: 'wetland_walkabout',
  title: 'Wetland Walkabout at Armand Bayou',
  body: `Each spring, BRSA students participate in the Wetland Walkabout at Armand Bayou Nature Center — one of the largest urban wildlife refuges in the United States. We set up an interactive booth where we talk to visitors about native prairie restoration, hand out seed kits, and help people understand why the plants in their yards matter for local wildlife. It's one of our favorite events of the year because it puts us face to face with the community we're trying to serve.`,
  photo_1_url: '',
  photo_2_url: '',
  photo_3_url: '',
};

/* ─── Helpers ───────────────────────────────────────────────────── */
async function upsertStat(stat, patch, queryClient) {
  if (stat?.id) {
    await base44.entities.AccomplishmentStat.update(stat.id, patch);
  } else {
    await base44.entities.AccomplishmentStat.create({ ...DEFAULT_STATS.find(d => d.key === stat.key), ...patch });
  }
  queryClient.invalidateQueries({ queryKey: ['accomplishment-stats'] });
}

async function upsertSection(section, defaultData, patch, queryClient) {
  if (section?.id) {
    await base44.entities.Accomplishment.update(section.id, patch);
  } else {
    await base44.entities.Accomplishment.create({ key: defaultData.key, section_key: defaultData.key, ...defaultData, ...patch });
  }
  queryClient.invalidateQueries({ queryKey: ['accomplishment-sections'] });
}

/* ─── Editable stat card ────────────────────────────────────────── */
function StatCard({ statData, dbRecord, isAdmin, onSave }) {
  const save = (field) => (val) => onSave(dbRecord, { [field]: val });
  return (
    <div className="py-12 px-4 md:px-8">
      <EditableText as="div" value={statData.value} onSave={save('value')} isAdmin={isAdmin}
        className="font-display text-5xl md:text-6xl text-forest" />
      <EditableText as="div" value={statData.label} onSave={save('label')} isAdmin={isAdmin}
        className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-muted-foreground mt-2" />
      <EditableText as="p" value={statData.sub} onSave={save('sub')} isAdmin={isAdmin}
        className="text-sm text-foreground/60 mt-1" />
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────────────────── */
export default function Accomplishments() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const queryClient = useQueryClient();

  const { data: dbStats = [] } = useQuery({
    queryKey: ['accomplishment-stats'],
    queryFn: () => base44.entities.AccomplishmentStat.list(),
  });

  const { data: dbSections = [], isLoading } = useQuery({
    queryKey: ['accomplishment-sections'],
    queryFn: () => base44.entities.Accomplishment.list(),
  });

  // Merge defaults with DB values
  const statsMerged = DEFAULT_STATS.map(def => {
    const db = dbStats.find(r => r.key === def.key);
    return { data: db ? { ...def, ...db } : def, db };
  });

  const pageHeader = dbSections.find(r => r.section_key === 'page_header');
  const walkabout  = dbSections.find(r => r.section_key === 'wetland_walkabout');
  const headerData  = pageHeader  ? { ...DEFAULT_PAGE,     ...pageHeader  } : DEFAULT_PAGE;
  const walkData    = walkabout   ? { ...DEFAULT_WALKABOUT,...walkabout   } : DEFAULT_WALKABOUT;

  const saveSection = (section, defaultData) => async (field, val) => {
    await upsertSection(section, defaultData, { [field]: val }, queryClient);
  };

  return (
    <div className="pt-28 md:pt-36">
      {/* Page header */}
      <section className="max-w-[1100px] mx-auto px-6 md:px-10 pb-16">
        <p className="section-label mb-5">What We've Done</p>
        <EditableText
          as="h1"
          value={headerData.title}
          onSave={(v) => upsertSection(pageHeader, DEFAULT_PAGE, { title: v }, queryClient)}
          isAdmin={isAdmin}
          className="font-display text-bark text-[clamp(2.8rem,8vw,6rem)] leading-[0.92] mb-10"
        />
        <EditableText
          as="p"
          value={headerData.body}
          onSave={(v) => upsertSection(pageHeader, DEFAULT_PAGE, { body: v }, queryClient)}
          isAdmin={isAdmin}
          multiline
          className="text-foreground/75 text-lg md:text-xl leading-relaxed max-w-2xl"
        />
      </section>

      <div className="vine-divider max-w-[1100px] mx-auto" />

      {/* Stats */}
      <section className="bg-secondary border-y border-border">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3">
          {statsMerged.map(({ data, db }, i) => (
            <div key={data.key} className={i !== 0 ? 'md:border-l border-border' : ''}>
              <StatCard
                statData={data}
                dbRecord={db || { key: data.key }}
                isAdmin={isAdmin}
                onSave={(rec, patch) => upsertStat({ ...rec, key: data.key }, patch, queryClient)}
              />
            </div>
          ))}
        </div>
        {isAdmin && (
          <p className="text-center font-mono-tech text-[10px] text-muted-foreground uppercase tracking-[0.15em] pb-4">
            — hover any number, label, or subtitle above to edit —
          </p>
        )}
      </section>

      {/* Wetland Walkabout */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <p className="section-label mb-5">Field Event</p>

          {isLoading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-10 bg-secondary rounded-sm w-2/3" />
              <div className="h-4 bg-secondary rounded-sm w-full" />
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[0,1,2].map(i => <div key={i} className="aspect-[4/3] bg-secondary rounded-sm" />)}
              </div>
            </div>
          ) : (
            <>
              <EditableText
                as="h2"
                value={walkData.title}
                onSave={(v) => upsertSection(walkabout, DEFAULT_WALKABOUT, { title: v }, queryClient)}
                isAdmin={isAdmin}
                className="font-display text-bark text-4xl md:text-5xl leading-tight mb-6"
              />
              <EditableText
                as="p"
                value={walkData.body}
                onSave={(v) => upsertSection(walkabout, DEFAULT_WALKABOUT, { body: v }, queryClient)}
                isAdmin={isAdmin}
                multiline
                className="text-foreground/75 text-lg leading-relaxed max-w-3xl mb-12"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {['photo_1_url', 'photo_2_url', 'photo_3_url'].map((field, i) => (
                  <EditablePhotoBlock
                    key={field}
                    label={`Photo ${i + 1}`}
                    currentUrl={walkData[field]}
                    isAdmin={isAdmin}
                    onSave={(url) => upsertSection(walkabout, DEFAULT_WALKABOUT, { [field]: url }, queryClient)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}