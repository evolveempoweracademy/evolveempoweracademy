"use client";

import React from "react";
import { Check } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/types/crm";

/**
 * A lead's product categories are stored in the single `productCategory` column as
 * a comma-separated list ("Aviation, Personality Development"), so older single-category leads and
 * the leads list / CSV export keep working unchanged.
 */
export function parseProductCategories(value?: string | null): string[] {
  return (value || "")
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);
}

/** Joins in the standard list order (any non-standard value kept at the end); null when empty. */
export function joinProductCategories(categories: string[]): string | null {
  const known = PRODUCT_CATEGORIES.filter((c) => categories.includes(c));
  const extra = categories.filter((c) => !PRODUCT_CATEGORIES.includes(c));
  const all = [...known, ...extra];
  return all.length > 0 ? all.join(", ") : null;
}

interface Props {
  value: string[];
  onChange: (categories: string[]) => void;
  disabled?: boolean;
}

export const ProductCategoryPicker: React.FC<Props> = ({ value, onChange, disabled }) => {
  // Keep values from older leads or imports visible even if they're not in the standard list.
  const options = [...PRODUCT_CATEGORIES, ...value.filter((c) => !PRODUCT_CATEGORIES.includes(c))];

  const toggle = (category: string) =>
    onChange(value.includes(category) ? value.filter((c) => c !== category) : [...value, category]);

  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Course interests">
      {options.map((category) => {
        const selected = value.includes(category);
        return (
          <button
            key={category}
            type="button"
            disabled={disabled}
            aria-pressed={selected}
            onClick={() => toggle(category)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border text-[13px] font-medium transition-colors disabled:opacity-50 ${
              selected
                ? "bg-[#123f32] border-[#123f32] text-white"
                : "bg-white border-[#D1D5DB] text-[#374151] hover:border-[#123f32]"
            }`}
          >
            {selected && <Check className="w-3.5 h-3.5" />}
            {category}
          </button>
        );
      })}
    </div>
  );
};
