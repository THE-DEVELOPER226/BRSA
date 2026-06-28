import React, { useState } from 'react';
import { Pencil, Check, X } from 'lucide-react';

/**
 * Inline-editable text block.
 * Props:
 *   value        – current text
 *   onSave(val)  – async callback to persist
 *   isAdmin      – show edit controls when true
 *   as           – HTML tag to render (default 'p')
 *   className    – class for the display element
 *   multiline    – textarea vs input
 *   placeholder  – placeholder for empty values
 */
export default function EditableText({
  value,
  onSave,
  isAdmin,
  as: Tag = 'p',
  className = '',
  multiline = false,
  placeholder = '',
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [saving, setSaving] = useState(false);

  const open = () => { setDraft(value || ''); setEditing(true); };
  const cancel = () => setEditing(false);

  const handleSave = async () => {
    setSaving(true);
    await onSave(draft);
    setSaving(false);
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="space-y-2 my-1">
        {multiline ? (
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={6}
            className="w-full text-sm border border-forest rounded-sm px-3 py-2 font-serif focus:outline-none bg-white leading-relaxed resize-y"
            autoFocus
          />
        ) : (
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="w-full border border-forest rounded-sm px-3 py-2 focus:outline-none bg-white"
            autoFocus
          />
        )}
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-1 px-3 py-1.5 bg-forest text-white font-mono-tech text-[10px] uppercase tracking-[0.1em] rounded-sm hover:bg-ochre transition-colors"
          >
            <Check className="w-3 h-3" /> {saving ? 'Saving…' : 'Save'}
          </button>
          <button
            onClick={cancel}
            className="flex items-center gap-1 px-3 py-1.5 border border-border text-muted-foreground font-mono-tech text-[10px] uppercase tracking-[0.1em] rounded-sm hover:border-bark hover:text-bark transition-colors"
          >
            <X className="w-3 h-3" /> Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group/text relative">
      <Tag className={className}>
        {value || <span className="text-muted-foreground italic text-sm">{placeholder}</span>}
      </Tag>
      {isAdmin && (
        <button
          onClick={open}
          className="inline-flex items-center gap-1 mt-1 px-2 py-1 border border-border text-muted-foreground font-mono-tech text-[9px] uppercase tracking-[0.1em] rounded-sm hover:border-forest hover:text-forest transition-colors opacity-0 group-hover/text:opacity-100"
        >
          <Pencil className="w-2.5 h-2.5" /> Edit
        </button>
      )}
    </div>
  );
}