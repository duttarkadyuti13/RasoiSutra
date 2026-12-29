import React, { useRef, useState } from 'react';
import { Camera, Check, Image as ImageIcon, Loader2, Upload, X } from 'lucide-react';
import { ASSETS } from '../../data/assets';
import { kitchenService } from '../../services/kitchenService';
import { useKitchenStore } from '../../store/useKitchenStore';
import { IngredientCategory } from '../../types';
import { Button } from '../ui/primitives';
import { SafeImage } from '../ui/SafeImage';

interface DetectedCandidate {
  name: string;
  quantity: string;
  category: IngredientCategory;
  freshness: 'Fresh' | 'Use Soon';
  daysUntilUse: number;
  selected: boolean;
}

export function IngredientPhotoUpload({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const addMultiplePantryItems = useKitchenStore((s) => s.addMultiplePantryItems);

  const [previewUrl, setPreviewUrl] = useState<string>(ASSETS.pantryScan);
  const [fileName, setFileName] = useState<string>('kitchen-produce-sample.jpg');
  const [scanning, setScanning] = useState(false);
  const [candidates, setCandidates] = useState<DetectedCandidate[]>([]);
  const [importedCount, setImportedCount] = useState<number | null>(null);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setImportedCount(null);
    setCandidates([]);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleUseSample = () => {
    setPreviewUrl(ASSETS.pantryScan);
    setFileName('kitchen-produce-sample.jpg');
    setCandidates([]);
    setImportedCount(null);
  };

  const handleRunPrototypeScan = () => {
    setScanning(true);
    setImportedCount(null);
    window.setTimeout(() => {
      const results = kitchenService.simulatePhotoDetection(fileName);
      setCandidates(results.map((item) => ({ ...item, selected: true })));
      setScanning(false);
    }, 650);
  };

  const toggleCandidate = (idx: number) => {
    setCandidates((prev) =>
      prev.map((item, i) =>
        i === idx ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const handleImportSelected = () => {
    const chosen = candidates.filter((c) => c.selected);
    if (chosen.length === 0) return;
    addMultiplePantryItems(
      chosen.map(({ selected: _s, ...rest }) => rest)
    );
    setImportedCount(chosen.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#241E1C]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-upload-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[20px] bg-[#FAF8F4] border border-[rgba(36,30,28,0.14)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[rgba(36,30,28,0.1)] bg-white px-6 py-4">
          <div>
            <h2 id="photo-upload-title" className="font-display text-xl font-semibold text-[#241E1C]">
              Upload Ingredients Photo
            </h2>
            <p className="text-xs text-[#5A524C] mt-0.5">
              Prototype preview · Simulated detection before live vision backend integration
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ingredient photo upload dialog"
            className="flex h-9 w-9 items-center justify-center rounded-[9px] border border-[rgba(36,30,28,0.14)] text-[#241E1C] hover:border-[#C48B1F] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="overflow-hidden rounded-[14px] border border-[rgba(36,30,28,0.12)] bg-white">
            <SafeImage
              src={previewUrl}
              alt="Kitchen produce photo ready for ingredient review"
              className="aspect-[4/3] w-full object-cover max-h-[280px]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="sr-only"
              onChange={handleFileChange}
            />
            <Button
              variant="goldOutline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              Choose or Capture Photo
            </Button>
            <Button variant="goldOutline" size="sm" onClick={handleUseSample}>
              <ImageIcon className="h-4 w-4" aria-hidden="true" />
              Use Sample Kitchen Photo
            </Button>
            <Button
              variant="gold"
              size="sm"
              onClick={handleRunPrototypeScan}
              disabled={scanning}
            >
              {scanning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Previewing...
                </>
              ) : (
                <>
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  Preview Detected Items
                </>
              )}
            </Button>
          </div>

          <p className="text-xs leading-relaxed text-[#5A524C] rounded-[10px] bg-[#FEF8E8] border border-[rgba(196,139,31,0.3)] px-3.5 py-2.5">
            Transparency note: live camera AI recognition is a planned backend feature. This preview uses sample ingredient detections matching the flat-lay image so you can experience the review-and-import workflow.
          </p>

          {candidates.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-[#241E1C]">
                  Review items to add ({candidates.filter((c) => c.selected).length} selected)
                </h3>
                <Button variant="gold" size="sm" onClick={handleImportSelected}>
                  Add Selected to Pantry
                </Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {candidates.map((item, idx) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => toggleCandidate(idx)}
                    className={`flex items-center justify-between gap-2 rounded-[10px] border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                      item.selected
                        ? 'border-[#2D5A4C] bg-[#E9F0ED]'
                        : 'border-[rgba(36,30,28,0.12)] bg-white'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-[#241E1C]">{item.name}</p>
                      <p className="text-xs text-[#5A524C]">
                        {item.quantity} · {item.freshness}
                      </p>
                    </div>
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded border ${
                        item.selected
                          ? 'bg-[#2D5A4C] border-[#2D5A4C] text-white'
                          : 'border-[rgba(36,30,28,0.25)]'
                      }`}
                    >
                      {item.selected && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {importedCount !== null && (
            <div className="rounded-[10px] bg-[#E9F0ED] border border-[#2D5A4C]/30 px-4 py-3 text-sm text-[#204237] flex items-center justify-between">
              <span>
                Checked {importedCount} selected item{importedCount === 1 ? '' : 's'} — new items added to your pantry (duplicates skipped automatically).
              </span>
              <Button variant="gold" size="sm" onClick={onClose}>
                Done
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
