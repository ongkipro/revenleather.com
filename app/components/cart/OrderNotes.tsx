import React, {useState, useEffect} from 'react';
import {FileText, Check, ChevronDown} from 'lucide-react';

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
    <div className={`pt-3 pb-2 border-t ${isDark ? 'border-white/10' : 'border-border-subtle'}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between text-xs font-medium py-1 cursor-pointer transition-colors ${
          isDark ? 'text-neutral-300 hover:text-white' : 'text-text-secondary hover:text-text-primary'
        }`}
      >
        <span className="flex items-center gap-1.5">
          <FileText className={`w-3.5 h-3.5 ${isDark ? 'text-[#C29B4A]' : 'text-accent-cognac'}`} />
          <span>Catatan Pesanan / Kartu Ucapan Kado</span>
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
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onBlur={handleBlur}
            rows={3}
            placeholder="Tuliskan instruksi pengiriman khusus atau pesan ucapan kado untuk penerima..."
            className={`w-full text-xs p-3 rounded-xl resize-none transition-colors focus:outline-none ${
              isDark
                ? 'border border-white/15 bg-white/5 text-white placeholder:text-neutral-500 focus:ring-1 focus:ring-[#C29B4A]'
                : 'border border-border-strong bg-canvas text-text-primary placeholder:text-text-tertiary focus:ring-1 focus:ring-accent-cognac'
            }`}
          />

          <div className={`flex items-center justify-between text-[11px] mt-1 ${isDark ? 'text-neutral-400' : 'text-text-tertiary'}`}>
            <span>Tersimpan otomatis saat Anda selesai mengetik</span>
            {isSaved && (
              <span className="text-emerald-400 flex items-center gap-1 font-medium">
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
