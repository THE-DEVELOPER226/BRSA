import React, { useState } from 'react';
import { Upload, Pencil, Check, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function EditablePhotoBlock({ label, currentUrl, isAdmin, onSave }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    setDraft(file_url);
    setUploading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    await onSave(draft);
    setSaving(false);
    setEditing(false);
  };

  return (
    <div className="relative group/photo">
      <div className="aspect-[4/3] bg-secondary border border-border rounded-sm overflow-hidden">
        {currentUrl ? (
          <img src={currentUrl} alt={label} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground font-mono-tech text-[11px] uppercase tracking-[0.15em]">
            {label}
          </div>
        )}
      </div>

      {isAdmin && !editing && (
        <button
          onClick={() => { setDraft(currentUrl || ''); setEditing(true); }}
          className="absolute bottom-2 right-2 bg-white border border-border rounded-sm px-2.5 py-1.5 flex items-center gap-1.5 text-forest font-mono-tech text-[10px] uppercase tracking-[0.1em] hover:bg-forest hover:text-white transition-colors shadow-sm opacity-0 group-hover/photo:opacity-100"
        >
          <Pencil className="w-3 h-3" /> Set Photo
        </button>
      )}

      {isAdmin && editing && (
        <div className="mt-2 p-3 border border-border rounded-sm bg-secondary/40 space-y-2">
          <label className="flex items-center gap-2 cursor-pointer px-3 py-2 border border-dashed border-forest rounded-sm bg-white hover:bg-secondary/60 transition-colors">
            <Upload className="w-3 h-3 text-forest" />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-forest">
              {uploading ? 'Uploading…' : 'Upload Photo'}
            </span>
            <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} disabled={uploading} />
          </label>
          {draft && (
            <div className="w-full h-16 bg-secondary border border-border rounded-sm overflow-hidden">
              <img src={draft} alt="preview" className="w-full h-full object-cover" />
            </div>
          )}
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Or paste a public image URL…"
            className="w-full text-xs border border-border rounded-sm px-2.5 py-2 font-mono-tech focus:outline-none focus:border-forest bg-white"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={saving || uploading}
              className="flex items-center gap-1 px-3 py-1.5 bg-forest text-white font-mono-tech text-[10px] uppercase tracking-[0.1em] rounded-sm hover:bg-ochre transition-colors"
            >
              <Check className="w-3 h-3" /> {saving ? 'Saving…' : 'Save'}
            </button>
            <button
              onClick={() => setEditing(false)}
              className="flex items-center gap-1 px-3 py-1.5 border border-border text-muted-foreground font-mono-tech text-[10px] uppercase tracking-[0.1em] rounded-sm hover:border-bark hover:text-bark transition-colors"
            >
              <X className="w-3 h-3" /> Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}