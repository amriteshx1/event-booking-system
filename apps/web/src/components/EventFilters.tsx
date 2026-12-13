import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { EventSearchFilters } from '@/lib/api';
import { cn } from '@/lib/utils';

const CATEGORIES = [
  { value: '', label: 'All' },
  { value: 'concert', label: 'Concert' },
  { value: 'conference', label: 'Conference' },
  { value: 'sports', label: 'Sports' },
  { value: 'theatre', label: 'Theatre' },
];

export interface FilterFormValues {
  name: string;
  venue: string;
  category: string;
  startDate: string;
  endDate: string;
  minPrice: string;
  maxPrice: string;
}

export const EMPTY_FILTERS: FilterFormValues = {
  name: '',
  venue: '',
  category: '',
  startDate: '',
  endDate: '',
  minPrice: '',
  maxPrice: '',
};

export function hasActiveFilters(values: FilterFormValues): boolean {
  return Object.values(values).some((v) => v.trim() !== '');
}

export function toApiSearchFilters(values: FilterFormValues): EventSearchFilters {
  const filters: EventSearchFilters = {};
  if (values.name.trim()) filters.name = values.name.trim();
  if (values.venue.trim()) filters.venue = values.venue.trim();
  if (values.category.trim()) filters.category = values.category.trim();
  if (values.startDate) {
    filters.startDate = new Date(`${values.startDate}T00:00:00`).toISOString();
  }
  if (values.endDate) {
    filters.endDate = new Date(`${values.endDate}T23:59:59.999`).toISOString();
  }
  if (values.minPrice.trim() !== '') filters.minPrice = values.minPrice.trim();
  if (values.maxPrice.trim() !== '') filters.maxPrice = values.maxPrice.trim();
  return filters;
}

interface EventFiltersProps {
  values: FilterFormValues;
  onChange: (next: FilterFormValues) => void;
  onSearch: (overrideValues?: FilterFormValues) => void;
  onClear: () => void;
  isSearching: boolean;
}

export function EventFilters({
  values,
  onChange,
  onSearch,
  onClear,
  isSearching,
}: EventFiltersProps) {
  const [showAdvanced, setShowAdvanced] = React.useState(false);

  const activeAdvancedCount = [
    values.startDate,
    values.endDate,
    values.minPrice,
    values.maxPrice,
  ].filter((v) => v.trim() !== '').length;

  function updateField<K extends keyof FilterFormValues>(
    field: K,
    val: FilterFormValues[K]
  ) {
    onChange({ ...values, [field]: val });
  }

  function handleCategoryClick(category: string) {
    const next = { ...values, category };
    onChange(next);
    onSearch(next);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSearch();
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter by category"
          className="inline-flex flex-wrap items-center gap-1.5"
        >
          {CATEGORIES.map((cat) => {
            const active = values.category === cat.value;
            return (
              <button
                key={cat.value || 'all'}
                type="button"
                aria-pressed={active}
                onClick={() => handleCategoryClick(cat.value)}
                className={cn(
                  'rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 active:scale-[0.98]',
                  active
                    ? 'border-[#111111] bg-[#111111] text-white'
                    : 'border-[#E5E2D9] bg-white text-[#575550] hover:border-[#111111] hover:text-[#111111]'
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {hasActiveFilters(values) && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClear}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear filters
          </Button>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-[#E5E2D9] bg-white p-4"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Label htmlFor="filter-name" className="mb-1.5 block">
              Event name
            </Label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]" />
              <Input
                id="filter-name"
                type="text"
                placeholder="Search concerts, summits, matches..."
                value={values.name}
                onChange={(e) => updateField('name', e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <div className="lg:col-span-4">
            <Label htmlFor="filter-venue" className="mb-1.5 block">
              Venue
            </Label>
            <Input
              id="filter-venue"
              type="text"
              placeholder="Arena, theatre, stadium..."
              value={values.venue}
              onChange={(e) => updateField('venue', e.target.value)}
            />
          </div>

          <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAdvanced((prev) => !prev)}
              aria-expanded={showAdvanced}
              className="shrink-0"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Date & Price</span>
              {activeAdvancedCount > 0 && (
                <span className="ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-md bg-[#111111] px-1 font-mono text-[10px] font-semibold text-white tabular-nums">
                  {activeAdvancedCount}
                </span>
              )}
            </Button>
            <Button type="submit" disabled={isSearching} className="flex-1">
              Search
            </Button>
          </div>
        </div>

        <div
          className="panel-reveal"
          data-open={showAdvanced}
          aria-hidden={!showAdvanced}
        >
          <div>
            {showAdvanced && (
              <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#EAE7DF] pt-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <Label htmlFor="filter-start-date" className="mb-1.5 block">
                    From date
                  </Label>
                  <Input
                    id="filter-start-date"
                    type="date"
                    value={values.startDate}
                    onChange={(e) => updateField('startDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="filter-end-date" className="mb-1.5 block">
                    To date
                  </Label>
                  <Input
                    id="filter-end-date"
                    type="date"
                    value={values.endDate}
                    onChange={(e) => updateField('endDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="filter-min-price" className="mb-1.5 block">
                    Min price ($)
                  </Label>
                  <Input
                    id="filter-min-price"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={values.minPrice}
                    onChange={(e) => updateField('minPrice', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="filter-max-price" className="mb-1.5 block">
                    Max price ($)
                  </Label>
                  <Input
                    id="filter-max-price"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="500.00"
                    value={values.maxPrice}
                    onChange={(e) => updateField('maxPrice', e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
