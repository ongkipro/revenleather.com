import React, {useState, useEffect} from 'react';
import {FileText, Check, ChevronDown} from 'lucide-react';

interface OrderNotesProps {
  initialNote?: string;
  onSaveNote: (note: string) => void;
  isSaving?: boolean;
}

export function OrderNotes({
  initialNote = '',
  onSaveNote,
  isSaving = false,
}: OrderNotesProps) {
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
    <div className="border-t border-border-subtle pt-3 pb-2">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-xs font-medium text-text-secondary hover:text-text-primary py-1 cursor-pointer"
      >
        <span className="flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-accent-cognac" />
          <span>Catatan Pesanan / Kartu Ucapan Kado</span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-text-tertiary transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="mt-2.5 animate-in fade-in duration-150">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onBlur={handleBlur}
            rows={3}
            placeholder="Tuliskan instruksi pengiriman khusus atau pesan ucapan kado untuk penerima..."
            className="w-full text-xs p-3 rounded-xl border border-border-strong bg-canvas text-text-primary focus:outline-none focus:ring-1 focus:ring-accent-cognac placeholder:text-text-tertiary resize-none"
          />

          <div className="flex items-center justify-between text-[11px] text-text-tertiary mt-1">
            <span>Tersimpan otomatis saat Anda selesai mengetik</span>
            {isSaved && (
              <span className="text-emerald-600 flex items-center gap-1 font-medium">
                <Check className="w-3 h-3" />
                Catatan Tersimpan
              </span>
            )}
            {isSaving && <span>Menyimpan...</span>}
          </div>
        </div>
      )}
    </div>
  );
}
