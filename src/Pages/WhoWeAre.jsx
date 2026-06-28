import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { usePageContent } from '@/hooks/usePageContent';
import EditableText from '@/components/accomplishments/EditableText';
import MemberCard from '@/components/members/MemberCard';
import { Users, Plus, Pencil, Check, X, Trash2 } from 'lucide-react';

function RosterRow({ member, isAdmin, onSaved, onDeleted }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(member.name);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!draft.trim()) return;
    setSaving(true);
    await base44.entities.RosterMember.update(member.id, { name: draft.trim() });
    setSaving(false);
    setEditing(false);
    onSaved();
  };

  const handleDelete = async () => {
    await base44.entities.RosterMember.delete(member.id);
    onDeleted();
  };

  if (editing) {
    return (
      <div className="flex items-center gap-1.5 py-1">
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') setEditing(false); }}
          className="flex-1 text-sm border border-forest rounded px-2 py-1 focus:outline-none bg-white"
        />
        <button onClick={handleSave} disabled={saving} className="p-1 text-forest hover:text-ochre"><Check className="w-3.5 h-3.5" /></button>
        <button onClick={() => setEditing(false)} className="p-1 text-muted-foreground hover:text-bark"><X className="w-3.5 h-3.5" /></button>
      </div>
    );
  }

  return (
    <div className="group/row flex items-center gap-1 py-1.5 border-b border-border/40">
      <span className="flex-1 text-sm text-foreground/80">{member.name}</span>
      {isAdmin && (
        <span className="flex gap-0.5 opacity-0 group-hover/row:opacity-100 transition-opacity">
          <button onClick={() => { setDraft(member.name); setEditing(true); }} className="p-1 text-muted-foreground hover:text-forest">
            <Pencil className="w-3 h-3" />
          </button>
          <button onClick={handleDelete} className="p-1 text-muted-foreground hover:text-destructive">
            <Trash2 className="w-3 h-3" />
          </button>
        </span>
      )}
    </div>
  );
}

function AddMemberRow({ onAdded }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);

  const handleAdd = async () => {
    if (!name.trim()) return;
    setSaving(true);
    await base44.entities.RosterMember.create({ name: name.trim() });
    setName('');
    setSaving(false);
    setOpen(false);
    onAdded();
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 mt-3 text-xs text-forest hover:text-ochre font-mono-tech uppercase tracking-wider transition-colors"
      >
        <Plus className="w-3.5 h-3.5" /> Add member
      </button>
    );
  }

  return (
    <div className="flex items-center gap-1.5 mt-3">
      <input
        autoFocus
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') handleAdd(); if (e.key === 'Escape') setOpen(false); }}
        placeholder="Full name..."
        className="flex-1 text-sm border border-forest rounded px-2 py-1 focus:outline-none bg-white"
      />
      <button onClick={handleAdd} disabled={saving} className="p-1 text-forest hover:text-ochre"><Check className="w-3.5 h-3.5" /></button>
      <button onClick={() => setOpen(false)} className="p-1 text-muted-foreground hover:text-bark"><X className="w-3.5 h-3.5" /></button>
    </div>
  );
}

export default function WhoWeAre() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const queryClient = useQueryClient();
  const { get, save } = usePageContent('who_we_are');

  const { data: members = [], isLoading: membersLoading } = useQuery({
    queryKey: ['members'],
    queryFn: () => base44.entities.Member.list('order'),
  });

  const { data: roster = [], isLoading: rosterLoading } = useQuery({
    queryKey: ['roster-members'],
    queryFn: () => base44.entities.RosterMember.list('name'),
  });

  const refresh = () => queryClient.invalidateQueries({ queryKey: ['roster-members'] });

  return (
    <div className="pt-28 md:pt-36">
      {/* About */}
      <section className="max-w-[1100px] mx-auto px-6 md:px-10 pb-16">
        <h1 className="font-display text-bark text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] mb-10">
          Youth-led.<br />
          <span className="text-forest">Student-run.</span><br />
          Texas-based.
        </h1>
        <div className="grid md:grid-cols-2 gap-10">
          <EditableText
            as="p"
            value={get('about_p1', 'The Biodiversity Restoration Student Association is an entirely student-run organization registered with the State of Texas. Our members are high school students from across the Greater Houston and League City area who care about the native ecosystems being lost to development — and want to do something real about it.')}
            onSave={(v) => save('about_p1', v)}
            isAdmin={isAdmin}
            multiline
            className="text-foreground/75 text-lg leading-relaxed"
          />
          <EditableText
            as="p"
            value={get('about_p2', 'We assemble and deliver native seed kits, participate in community events like the Wetland Walkabout at Armand Bayou Nature Center, visit elementary school classrooms, and share our work on social media. No adults running the show — just students who want to make a tangible impact before they graduate.')}
            onSave={(v) => save('about_p2', v)}
            isAdmin={isAdmin}
            multiline
            className="text-foreground/75 text-lg leading-relaxed"
          />
        </div>
      </section>

      <div className="vine-divider max-w-[1100px] mx-auto" />

      {/* Featured members (photos) */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <h2 className="font-display text-bark text-3xl md:text-4xl leading-tight mb-3">Meet the Founders</h2>
          <EditableText
            as="p"
            value={get('team_sub', 'Core students leading planting days, research, outreach, and partnerships.')}
            onSave={(v) => save('team_sub', v)}
            isAdmin={isAdmin}
            multiline
            className="text-foreground/60 text-sm mb-10"
          />

          {membersLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="aspect-[4/5] bg-secondary rounded-sm animate-pulse" />
              ))}
            </div>
          ) : members.length === 0 ? (
            <div className="border border-dashed border-border p-12 text-center rounded-sm">
              <Users className="w-7 h-7 text-forest mx-auto mb-3" />
              <p className="font-display text-xl text-bark mb-1">No founders added yet</p>
              <p className="text-muted-foreground text-sm">Add students from the admin dashboard.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {members.map((m, i) => (
                <MemberCard
                  key={m.id}
                  member={m}
                  index={i}
                  onUpdate={() => queryClient.invalidateQueries({ queryKey: ['members'] })}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="vine-divider max-w-[1100px] mx-auto" />

      {/* Full roster */}
      <section className="py-14 md:py-20">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <div className="flex items-baseline gap-3 mb-6">
            <h2 className="font-display text-bark text-3xl md:text-4xl">All Members</h2>
            {!rosterLoading && (
              <span className="text-muted-foreground text-sm">{roster.length} students</span>
            )}
          </div>

          {rosterLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-1">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="h-8 bg-secondary rounded animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6">
              {roster.map((m) => (
                <RosterRow
                  key={m.id}
                  member={m}
                  isAdmin={isAdmin}
                  onSaved={refresh}
                  onDeleted={refresh}
                />
              ))}
            </div>
          )}

          {isAdmin && <AddMemberRow onAdded={refresh} />}
        </div>
      </section>
    </div>
  );
}