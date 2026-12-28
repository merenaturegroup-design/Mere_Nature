import { useRef, useState } from 'react';
import { Bold, Italic, Heading2, List, Quote, Eye, Edit3 } from 'lucide-react';
import { RichText } from './RichText';

interface RichTextEditorProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

export function RichTextEditor({ label, value, onChange, placeholder, rows = 8 }: RichTextEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [preview, setPreview] = useState(false);

  const insertSnippet = (before: string, after = '', defaultText = '') => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = value.slice(start, end) || defaultText;
    const next = `${value.slice(0, start)}${before}${selected}${after}${value.slice(end)}`;
    onChange(next);
    setTimeout(() => {
      el.focus();
      const cursor = start + before.length + selected.length + after.length;
      el.setSelectionRange(cursor, cursor);
    }, 0);
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-sm font-medium text-[#222825]">{label}</label>
        <div className="inline-flex items-center gap-1 bg-[#F2EFE7] p-0.5 rounded-md">
          <button
            type="button"
            onClick={() => setPreview(false)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
              !preview ? 'bg-white text-[#143526] shadow-xs' : 'text-[#535E58] hover:text-[#143526]'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            Éditer
          </button>
          <button
            type="button"
            onClick={() => setPreview(true)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
              preview ? 'bg-white text-[#143526] shadow-xs' : 'text-[#535E58] hover:text-[#143526]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Aperçu
          </button>
        </div>
      </div>

      {!preview ? (
        <div className="border border-[#D8DDD4] rounded-lg bg-white overflow-hidden focus-within:border-[#143526] transition-colors">
          <div className="flex flex-wrap items-center gap-1 px-2.5 py-2 border-b border-[#E5E8E2] bg-[#FAF9F5]">
            <button
              type="button"
              title="Sous-titre"
              onClick={() => insertSnippet('\n\n## ', '\n\n', 'Sous-titre')}
              className="p-1.5 rounded text-[#535E58] hover:text-[#143526] hover:bg-[#E8EFE9] transition-colors cursor-pointer"
            >
              <Heading2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              title="Gras"
              onClick={() => insertSnippet('**', '**', 'texte important')}
              className="p-1.5 rounded text-[#535E58] hover:text-[#143526] hover:bg-[#E8EFE9] transition-colors cursor-pointer"
            >
              <Bold className="w-4 h-4" />
            </button>
            <button
              type="button"
              title="Italique"
              onClick={() => insertSnippet('*', '*', 'texte')}
              className="p-1.5 rounded text-[#535E58] hover:text-[#143526] hover:bg-[#E8EFE9] transition-colors cursor-pointer"
            >
              <Italic className="w-4 h-4" />
            </button>
            <button
              type="button"
              title="Liste à puces"
              onClick={() => insertSnippet('\n- ', '', 'Élément de liste')}
              className="p-1.5 rounded text-[#535E58] hover:text-[#143526] hover:bg-[#E8EFE9] transition-colors cursor-pointer"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              type="button"
              title="Citation"
              onClick={() => insertSnippet('\n\n> ', '\n\n', 'Citation')}
              className="p-1.5 rounded text-[#535E58] hover:text-[#143526] hover:bg-[#E8EFE9] transition-colors cursor-pointer"
            >
              <Quote className="w-4 h-4" />
            </button>
            <span className="ml-auto text-[11px] text-[#535E58] pr-1">Mise en forme sécurisée</span>
          </div>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={rows}
            placeholder={placeholder}
            className="w-full px-3.5 py-3 text-sm text-[#222825] bg-white focus:outline-none resize-y leading-relaxed"
          />
        </div>
      ) : (
        <div className="min-h-[160px] p-4 border border-[#D8DDD4] rounded-lg bg-white">
          {value.trim() ? (
            <RichText content={value} />
          ) : (
            <p className="text-sm text-[#535E58] italic">Aucun contenu à prévisualiser.</p>
          )}
        </div>
      )}
    </div>
  );
}
