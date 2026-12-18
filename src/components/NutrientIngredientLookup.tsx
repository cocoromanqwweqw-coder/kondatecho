import { useEffect, useRef } from 'react'
import {
  NUTRIENT_LOOKUPS,
  ingredientsForLookup,
  type NutrientLookupId,
} from '../lib/dayInsights'

interface Props {
  selected: NutrientLookupId | null
  onSelect: (id: NutrientLookupId | null) => void
  /** 足りないものから選んだとき、一覧までスクロールする */
  scrollToken?: number
}

export function NutrientIngredientLookup({ selected, onSelect, scrollToken = 0 }: Props) {
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!selected || scrollToken === 0) return
    listRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [selected, scrollToken])

  return (
    <section className="rounded-xl border border-orange-100 bg-white p-3">
      <h3 className="text-sm font-bold text-gray-800">材料を調べる</h3>
      <p className="mt-0.5 text-[11px] text-gray-500">100gあたりの目安で、左が多い順です</p>
      <div className="mt-2 flex flex-wrap gap-1">
        {NUTRIENT_LOOKUPS.map((row) => (
          <button
            key={row.id}
            type="button"
            onClick={() => onSelect(selected === row.id ? null : row.id)}
            className={`rounded-full border px-2 py-1 text-xs transition ${
              selected === row.id
                ? 'border-orange-500 bg-orange-500 text-orange-950'
                : 'border-gray-200 bg-white text-gray-600 hover:border-orange-300'
            }`}
          >
            {row.label}
          </button>
        ))}
      </div>
      {selected && (
        <div ref={listRef} className="mt-2 flex flex-wrap gap-1">
          {ingredientsForLookup(selected).map((name) => (
            <span
              key={name}
              className="rounded-full bg-orange-50 px-2 py-0.5 text-[11px] text-gray-700"
            >
              {name}
            </span>
          ))}
        </div>
      )}
    </section>
  )
}
