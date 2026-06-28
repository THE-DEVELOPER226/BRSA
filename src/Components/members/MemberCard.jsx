import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { Pencil, Check, X, Upload } from 'lucide-react';

function InlineEdit({ value, onSave, multiline, className, placeholder }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await onSave(draft);
    setSaving(false);
    setEditing(false);
  };

  const handleCancel = () => {
    setDraft(value);
    setEditing(false);
  };

  if (!editing) {
    return (
      <span
        className={`group/inline relative cursor-pointer hover:bg-forest/5 rounded-sm transition-colors ${className}`}
        onClick={() => { setDraft(value); setEditing(true); }}
        title="Click to edit"
      >
        {value || <span className="text-muted-foreground italic">{placeholder}</span>}
        <Pencil className="inline-block ml-1 w-3 h-3 text-forest opacity-0 group-hover/inline:opacity-60 transition-opacity" />
      </span>
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      {multiline ? (
        <textarea
          autoFocus
          value={draft}
          onChange={e => setDraft(e.target.value)}
          rows={5}
          className="w-full text-sm border border-forest rounded-sm px-2.5 py-2 font-serif focus:outline-none bg-white resize-none"
        />
      ) : (
        <input
          autoFocus
          type="text"
          value={draft}
          onChange={e => setDraft(e.target.value)}
          className="w-full text-sm border border-forest rounded-sm px-2.5 py-2 focus:outline-none bg-white"
        />
      )}
      <div className="flex gap-1.5">
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-1 px-3 py-1 bg-forest text-white font-mono-tech text-[10px] uppercase tracking-[0.1em] rounded-sm hover:bg-ochre transition-colors"
        >
          <Check className="w-3 h-3" /> {saving ? 'Saving…' : 'Save'}
        </button>
        <button
          onClick={handleCancel}
          className="flex items-center gap-1 px-3 py-1 border border-border text-muted-foreground font-mono-tech text-[10px] uppercase tracking-[0.1em] rounded-sm hover:border-bark hover:text-bark transition-colors"
        >
          <X className="w-3 h-3" /> Cancel
        </button>
      </div>
    </div>
  );
}

export default function MemberCard({ member, index, onUpdate }) {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const num = String(index + 1).padStart(2, '0');
  const [editingPhoto, setEditingPhoto] = useState(false);
  const [url, setUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    setUrl(file_url);
    setUploading(false);
  };

  const handlePhotoSave = async () => {
    setSaving(true);
    await base44.entities.Member.update(member.id, { photo_url: url });
    if (onUpdate) onUpdate();
    setSaving(false);
    setEditingPhoto(false);
  };

  const saveField = (field) => async (val) => {
    await base44.entities.Member.update(member.id, { [field]: val });
    if (onUpdate) onUpdate();
  };

  return (
    <article className="group bg-white border border-border rounded-sm overflow-hidden hover:border-forest hover:shadow-md transition-all duration-300">
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        {member.photo_url ? (
          <img
            src={member.photo_url}
            alt={member.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground font-display uppercase text-5xl">
            {(member.name || '?').charAt(0)}
          </div>
        )}
        <div className="absolute top-3 left-3 bg-white/90 border border-border px-2 py-1 font-mono-tech text-[10px] uppercase tracking-[0.15em] text-forest">
          {num}
        </div>
        {isAdmin && !editingPhoto && (
          <button
            onClick={() => { setUrl(member.photo_url || ''); setEditingPhoto(true); }}
            className="absolute bottom-3 right-3 bg-white border border-border rounded-sm px-2.5 py-1.5 flex items-center gap-1.5 text-forest font-mono-tech text-[10px] uppercase tracking-[0.1em] hover:bg-forest hover:text-white transition-colors shadow-sm"
          >
            <Pencil className="w-3 h-3" /> Photo
          </button>
        )}
      </div>

      {isAdmin && editingPhoto && (
        <div className="px-4 pt-3 pb-2 border-t border-border bg-secondary/40 space-y-2">
          <label className="flex items-center gap-2 cursor-pointer px-3 py-2 border border-dashed border-forest rounded-sm bg-white hover:bg-secondary/60 transition-colors">
            <Upload className="w-3 h-3 text-forest" />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-forest">
              {uploading ? 'Uploading…' : 'Upload Photo'}
            </span>
            <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} disabled={uploading} />
          </label>
          {url && (
            <div className="w-full h-20 bg-secondary border border-border rounded-sm overflow-hidden">
              <img src={url} alt="preview" className="w-full h-full object-cover" />
            </div>
          )}
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Or paste a public image URL…"
            className="w-full text-xs border border-border rounded-sm px-2.5 py-2 font-mono-tech focus:outline-none focus:border-forest bg-white"
          />
          <div className="flex gap-2">
            <button
              onClick={handlePhotoSave}
              disabled={saving || uploading}
              className="flex items-center gap-1 px-3 py-1.5 bg-forest text-white font-mono-tech text-[10px] uppercase tracking-[0.1em] rounded-sm hover:bg-ochre transition-colors"
            >
              <Check className="w-3 h-3" /> {saving ? 'Saving…' : 'Save'}
            </button>
            <button
              onClick={() => setEditingPhoto(false)}
              className="flex items-center gap-1 px-3 py-1.5 border border-border text-muted-foreground font-mono-tech text-[10px] uppercase tracking-[0.1em] rounded-sm hover:border-bark hover:text-bark transition-colors"
            >
              <X className="w-3 h-3" /> Cancel
            </button>
          </div>
        </div>
      )}

      <div className="p-5">
        {isAdmin ? (
          <>
            <InlineEdit
              value={member.title || ''}
              onSave={saveField('title')}
              placeholder="Add title…"
              className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-ochre mb-1.5"
            />
            <InlineEdit
              value={member.name || ''}
              onSave={saveField('name')}
              placeholder="Name…"
              className="block font-display text-bark text-xl leading-tight"
            />
            <div className="mt-3">
              <InlineEdit
                value={member.bio || ''}
                onSave={saveField('bio')}
                multiline
                placeholder="Add bio…"
                className="block text-sm text-foreground/70 leading-relaxed"
              />
            </div>
          </>
        ) : (
          <>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-ochre mb-1.5">
              {member.title || 'Member'}
            </div>
            <h3 className="font-display text-bark text-xl leading-tight">{member.name}</h3>
            {member.bio && (
              <p className="mt-3 text-sm text-foreground/70 leading-relaxed">{member.bio}</p>
            )}
          </>
        )}
      </div>
    </article>
  );
}