import React, { useState } from 'react';
import { Pencil, Check, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function SpeciesCard({ species, index, imgUrl, savedRecordId, isAdmin, onImageSaved }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [saving, setSaving] = useState(false);

  const handleOpen = () => {
    setDraft(imgUrl || '');
    setEditing(true);
  };

  const handleSave = async () => {
    setSaving(true);
    if (savedRecordId) {
      await base44.entities.SpeciesImage.update(savedRecordId, { img_url: draft });
    } else {
      await base44.entities.SpeciesImage.create({ species_name: species.name, img_url: draft });
    }
    onImageSaved();
    setSaving(false);
    setEditing(false);
  };

  const handleCancel = () => {
    setEditing(false);
  };

  return (
    <div className="bg-white border border-border rounded-sm overflow-hidden hover:border-forest transition-colors group">
      <div className="aspect-[3/2] overflow-hidden bg-secondary relative">
        {imgUrl ? (
          <img
            src={imgUrl}
            alt={species.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground font-mono-tech text-[11px] uppercase tracking-[0.15em]">
            No image
          </div>
        )}
        {isAdmin && !editing && (
          <button
            onClick={handleOpen}
            className="absolute bottom-2 right-2 bg-white border border-border rounded-sm px-2.5 py-1.5 flex items-center gap-1.5 text-forest font-mono-tech text-[10px] uppercase tracking-[0.1em] hover:bg-forest hover:text-white transition-colors shadow-sm opacity-0 group-hover:opacity-100"
          >
            <Pencil className="w-3 h-3" /> Set Image
          </button>
        )}
      </div>

      {isAdmin && editing && (
        <div className="px-4 pt-3 pb-1 border-t border-border bg-secondary/40">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Paste image URL here..."
            className="w-full text-xs border border-border rounded-sm px-2.5 py-2 font-mono-tech focus:outline-none focus:border-forest bg-white"
            autoFocus
          />
          <div className="flex gap-2 mt-2 mb-1">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-1 px-3 py-1.5 bg-forest text-white font-mono-tech text-[10px] uppercase tracking-[0.1em] rounded-sm hover:bg-ochre transition-colors"
            >
              <Check className="w-3 h-3" /> {saving ? 'Saving…' : 'Save'}
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center gap-1 px-3 py-1.5 border border-border text-muted-foreground font-mono-tech text-[10px] uppercase tracking-[0.1em] rounded-sm hover:border-bark hover:text-bark transition-colors"
            >
              <X className="w-3 h-3" /> Cancel
            </button>
          </div>
        </div>
      )}

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-display text-bark text-lg leading-tight">{species.name}</h3>
          <span className="font-mono-tech text-[10px] text-muted-foreground shrink-0 mt-1">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <div className="font-mono-tech text-[11px] text-sage italic mb-3">{species.latin}</div>
        <p className="text-sm text-foreground/70 leading-relaxed">{species.role}</p>
      </div>
    </div>
  );
}