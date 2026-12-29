import React, {useState, useEffect, useRef} from 'react';
import {FileText, Check, ChevronDown} from 'lucide-react';
import {useStorefrontTranslations} from '~/lib/translations';

interface OrderNotesProps {
  initialNote?: string;
  onSaveNote: (note: string) => void;
  isSaving?: boolean;
  hasError?: boolean;
}

export function OrderNotes({
  initialNote = '',
  onSaveNote,
  isSaving = false,
  hasError = false,
}: OrderNotesProps) {
  const t = useStorefrontTranslations().cart;
  const [isOpen, setIsOpen] = useState(Boolean(initialNote));
  const [note, setNote] = useState(initialNote);
  const [isSaved, setIsSaved] = useState(false);
  const savePending = useRef(false);

  useEffect(() => {
    setNote(initialNote);
  }, [initialNote]);

  const handleBlur = () => {
    if (note !== initialNote) {
      savePending.current = true;
      setIsSaved(false);
      onSaveNote(note);
    }
  };

  // Confirm only after the server answered, and only if it accepted the note.
  useEffect(() => {
    if (isSaving || !savePending.current) return;
    savePending.current = false;
    if (hasError) return;
    setIsSaved(true);
  }, [isSaving]);

  useEffect(() => {
    if (!isSaved) return;
    const timer = setTimeout(() => setIsSaved(false), 2000);
    return () => clearTimeout(timer);
  }, [isSaved]);

  return (
    <div className="pt-2 pb-1">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="order-notes"
        className="w-full min-h-9 flex items-center justify-between text-xs font-sans font-medium py-1.5 cursor-pointer transition-colors text-text-secondary hover:text-text-primary"
      >
        <span className="flex items-center gap-1.5">
          <FileText
            className="w-3.5 h-3.5 text-accent-cognac"
            aria-hidden="true"
          />
          <span>{t.notesToggle}</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 text-text-muted ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div className="mt-2">
          <textarea
            id="order-notes"
            aria-label={t.notesToggle}
            maxLength={500}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onBlur={handleBlur}
            rows={3}
            placeholder={t.orderNotesPlaceholder}
            className="w-full text-base sm:text-sm font-sans p-3 rounded-none resize-none transition-colors border bg-white border-border-strong text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-cognac"
          />

          <div className="flex items-center justify-between text-xs font-sans text-text-muted mt-1.5">
            <span>{t.notesHint}</span>
            {isSaved && (
              <span className="text-status-success flex items-center gap-1 font-medium">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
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
