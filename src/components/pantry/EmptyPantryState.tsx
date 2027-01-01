import React from 'react';
import { Camera, Plus, ShoppingBasket } from 'lucide-react';
import { Button } from '../ui/primitives';

interface EmptyPantryStateProps {
  onAddFirstIngredient: () => void;
  onOpenUpload?: () => void;
  compact?: boolean;
}

export function EmptyPantryState({
  onAddFirstIngredient,
  onOpenUpload,
  compact = false,
}: EmptyPantryStateProps) {
  return (
    <div
      className={`rounded-[20px] border border-[rgba(45,90,76,0.18)] bg-[#F4EFE7]/60 text-center ${
        compact ? 'px-6 py-10' : 'px-6 py-14 sm:px-10 sm:py-16'
      }`}
    >
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-[16px] bg-[#E8EFE9] text-[#2D5A4C] border border-[#2D5A4C]/18">
        <ShoppingBasket className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
      </div>

      <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#241E1C]">
        Your pantry is waiting to be filled!
      </h2>
      <p className="mx-auto mt-2.5 max-w-md text-sm sm:text-[15px] leading-relaxed text-[#5A524C]">
        Start by adding the ingredients you currently have in your kitchen.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Button variant="gold" size="lg" onClick={onAddFirstIngredient}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Your First Ingredient
        </Button>

        {onOpenUpload && (
          <Button variant="goldOutline" size="lg" onClick={onOpenUpload}>
            <Camera className="h-4 w-4" aria-hidden="true" />
            Upload Ingredients Photo
          </Button>
        )}
      </div>
    </div>
  );
}
