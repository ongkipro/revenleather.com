import React, {useState, useEffect} from 'react';
import {FileText, Check, ChevronDown} from 'lucide-react';
import {useStorefrontTranslations, fill} from '~/lib/translations';

interface OrderNotesProps {
  initialNote?: string;
  onSaveNote: (note: string) => void;
  isSaving?: boolean;
  isDark?: boolean;
}

export function OrderNotes({
  initialNote = '',
  onSaveNote,
  isSaving = false,
  isDark = false,
}: OrderNotesProps) {
  const t = useStorefrontTranslations().cart;
  const [isOpen, setIsOpen] = useState(Boolean(initialNote));
  const [note, setNote] = useState(initialNote);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setNote(initialNote);
  }, [initialNote]);

  const handleBlur = () => {
    if (note !== initialNote) {
      onSaveNote(note);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  return (
    <div className="pt-3 pb-2">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="order-notes"
        className={`w-full flex items-center justify-between text-xs font-medium py-1 cursor-pointer transition-colors ${
          isDark
            ? 'text-neutral-300 hover:text-white'
            : 'text-text-secondary hover:text-text-primary'
        }`}
      >
        <span className="flex items-center gap-1.5">
          <FileText
            className={`w-3.5 h-3.5 ${
              isDark ? 'text-[#C29B4A]' : 'text-accent-cognac'
            }`}
          />
          <span>{t.notesToggle}</span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          } ${isDark ? 'text-neutral-400' : 'text-text-tertiary'}`}
        />
      </button>

      {isOpen && (
        <div className="mt-2.5 animate-in fade-in duration-150">
          <textarea
            id="order-notes"
            aria-label={t.notesToggle}
            maxLength={500}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onBlur={handleBlur}
            rows={3}
            placeholder={t.orderNotesPlaceholder}
            className={`w-full text-xs p-3 rounded-none resize-none transition-colors border focus:outline-none ${
              isDark
                ? 'bg-white/5 border-white/10 text-white placeholder:text-neutral-500 focus:border-[#C29B4A]'
                : 'bg-black/[0.02] border-neutral-300 text-text-primary placeholder:text-text-tertiary focus:border-accent-cognac'
            }`}
          />

          <div
            className={`flex items-center justify-between text-[11px] mt-1 ${
              isDark ? 'text-neutral-400' : 'text-text-tertiary'
            }`}
          >
            <span>{t.notesHint}</span>
            {isSaved && (
              <span className="text-emerald-400 flex items-center gap-1 font-medium">
                <Check className="w-3 h-3" />
                {t.notesSaved}
              </span>
            )}
            {isSaving && <span>{t.saving}</span>}
          </div>
        </div>
      )}
    </div>
  );
}
