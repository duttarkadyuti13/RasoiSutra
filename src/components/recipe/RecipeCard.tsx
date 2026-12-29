import React from 'react';
import { Bookmark, Clock, ArrowUpRight } from 'lucide-react';
import { RecipeRecommendation } from '../../types';
import { cn, formatTime } from '../../lib/utils';
import { SafeImage } from '../ui/SafeImage';

export function RecipeCard({
  recommendation,
  onSelect,
  isSaved,
  onToggleSave,
  showReason = true,
  className,
}: {
  recommendation: RecipeRecommendation;
  onSelect: (recipeId: string) => void;
  isSaved?: boolean;
  onToggleSave?: (recipeId: string) => void;
  showReason?: boolean;
  className?: string;
}) {
  const { recipe, matchedIngredients, missingIngredients, useFirstMatched, reasons } =
    recommendation;
  const totalMinutes = recipe.prepMinutes + recipe.cookMinutes;
  const requiredCount = recipe.ingredients.filter((i) => !i.optional).length;

  return (
    <article
      className={cn(
        'rs-card rs-card-interactive group flex flex-col overflow-hidden h-full',
        className
      )}
    >
      <button
        type="button"
        onClick={() => onSelect(recipe.id)}
        className="relative aspect-[4/3] w-full overflow-hidden text-left cursor-pointer focus-visible:outline-offset-[-2px]"
      >
        <SafeImage
          src={recipe.imageUrl}
          alt={recipe.title}
          fallbackColor={recipe.motifColor}
          fallbackAccent={recipe.motifAccent}
          fallbackTitle={recipe.title}
          className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#5A524C] flex flex-wrap items-center gap-x-1.5 gap-y-0.5 tabular-nums">
              <span>{recipe.cuisine}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {formatTime(totalMinutes)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{recipe.spiceLevel}</span>
            </p>
            <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug text-[#241E1C] group-hover:text-[#2D5A4C] transition-colors">
              <button
                type="button"
                onClick={() => onSelect(recipe.id)}
                className="text-left cursor-pointer"
              >
                {recipe.title}
              </button>
            </h3>
          </div>
          {onToggleSave && (
            <button
              type="button"
              onClick={() => onToggleSave(recipe.id)}
              aria-label={isSaved ? `Remove ${recipe.title} from saved` : `Save ${recipe.title}`}
              className={cn(
                'shrink-0 p-2 rounded-[9px] border transition-colors cursor-pointer min-w-[36px] min-h-[36px] flex items-center justify-center',
                isSaved
                  ? 'border-[#C48B1F] bg-[#FEF8E8] text-[#241E1C]'
                  : 'border-[rgba(36,30,28,0.12)] text-[#5A524C] hover:border-[#C48B1F] hover:text-[#241E1C]'
              )}
            >
              <Bookmark className={cn('h-4 w-4', isSaved && 'fill-[#F2B749]')} />
            </button>
          )}
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[#5A524C] line-clamp-2">
          {recipe.subtitle}
        </p>

        {showReason && reasons.length > 0 && (
          <p className="mt-3 pt-3 border-t border-[rgba(36,30,28,0.08)] text-xs leading-relaxed text-[#2D5A4C] font-medium">
            {reasons[0]}
          </p>
        )}

        <div className="mt-auto pt-4 flex items-center justify-between gap-3">
          <p className="text-xs text-[#5A524C] tabular-nums">
            <span className="font-semibold text-[#241E1C]">
              {matchedIngredients.length}/{requiredCount}
            </span>{' '}
            ingredients on hand
            {missingIngredients.length === 0
              ? ' · Ready to cook'
              : useFirstMatched.length > 0
              ? ` · Uses ${useFirstMatched[0]}`
              : ''}
          </p>

          <button
            type="button"
            onClick={() => onSelect(recipe.id)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#241E1C] border-b border-[#C48B1F] pb-0.5 hover:text-[#2D5A4C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            View recipe
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
