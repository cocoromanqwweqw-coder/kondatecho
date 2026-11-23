import type { Recipe } from '../types'
import {
  buildJapaneseSearchVariants,
  expandIngredientQuery,
  normalizeProlongedSound,
} from './japaneseText'

export interface RecipeSearchIndexEntry {
  recipe: Recipe
  nameVariants: string[]
  descriptionVariants: string[]
  textVariants: string[]
  ingredientVariantGroups: string[][]
}

function variantsForText(text: string): string[] {
  return buildJapaneseSearchVariants(text)
    .map(normalizeProlongedSound)
    .filter((v): v is string => Boolean(v))
}

export function buildRecipeSearchIndex(recipes: Recipe[]): RecipeSearchIndexEntry[] {
  return recipes.map((recipe) => {
    const nameVariants = variantsForText(recipe.name)
    const descriptionVariants = variantsForText(recipe.description)
    const textVariants = new Set<string>([...nameVariants, ...descriptionVariants])
    const ingredientVariantGroups = recipe.ingredients.map((ing) =>
      variantsForText(ing).filter(Boolean)
    )
    for (const group of ingredientVariantGroups) {
      for (const v of group) textVariants.add(v)
    }
    return {
      recipe,
      nameVariants,
      descriptionVariants,
      textVariants: [...textVariants],
      ingredientVariantGroups,
    }
  })
}

function queryVariants(query: string): string[] {
  return expandIngredientQuery(query)
    .map(normalizeProlongedSound)
    .filter((v): v is string => Boolean(v))
}

function typedVariants(query: string): string[] {
  return variantsForText(query)
}

function splitSearchTerms(query: string): string[] {
  return query
    .trim()
    .split(/[\s,、，+/／]+/)
    .map((term) => term.trim())
    .filter(Boolean)
}

/** 入力そのもの＋「豚肉」→「豚」のように末尾の「肉」を外した語 */
function nameNeedles(term: string): string[] {
  const needles = new Set(typedVariants(term))
  for (const v of [...needles]) {
    if (v.endsWith('にく') && v.length > 2) needles.add(v.slice(0, -2))
  }
  return [...needles]
}

function bestSubstringScore(haystacks: string[], needles: string[]): number {
  let best = 0
  for (const hay of haystacks) {
    if (!hay) continue
    for (const q of needles) {
      if (!q) continue
      if (hay === q) {
        best = Math.max(best, 10_000)
        continue
      }
      if (hay.startsWith(q)) {
        best = Math.max(best, 7_200 - Math.min(hay.length - q.length, 80) * 12)
        continue
      }
      const idx = hay.indexOf(q)
      if (idx >= 0) {
        const extra = hay.length - q.length
        best = Math.max(best, 4_400 - idx * 35 - Math.min(extra, 80) * 8)
      }
    }
  }
  return best
}

function bestIngredientScore(entry: RecipeSearchIndexEntry, needles: string[]): number {
  let best = 0
  for (const group of entry.ingredientVariantGroups) {
    best = Math.max(best, bestSubstringScore(group, needles))
  }
  return best
}

export function scoreIndexedRecipeSearch(
  entry: RecipeSearchIndexEntry,
  query = '',
  ingredient = ''
): number {
  let score = 0
  const nameTerms = splitSearchTerms(query)
  const ingredientTerms = splitSearchTerms(ingredient)

  let nameTermHits = 0
  for (const term of nameTerms) {
    const needles = nameNeedles(term)
    const nameHit = bestSubstringScore(entry.nameVariants, needles)
    if (nameHit > 0) {
      score += nameHit
      nameTermHits += 1
      continue
    }
    const descHit = bestSubstringScore(entry.descriptionVariants, needles)
    const ingHit = bestIngredientScore(entry, needles)
    score += Math.max(descHit * 0.12, ingHit * 0.22)
  }
  if (nameTerms.length > 1 && nameTermHits === nameTerms.length) {
    score += 1_500
  }

  for (const term of ingredientTerms) {
    const typed = typedVariants(term)
    const typedHit = bestIngredientScore(entry, typed)
    const aliasHit =
      typedHit > 0 ? 0 : bestIngredientScore(entry, queryVariants(term))
    score += typedHit * 0.85 + aliasHit * 0.28
    score += bestSubstringScore(entry.nameVariants, nameNeedles(term)) * 0.45
  }

  if (entry.recipe.custom) score += 80
  return score
}

export function sortIndexedRecipesBySearch(
  entries: RecipeSearchIndexEntry[],
  options: { query?: string; ingredient?: string } = {}
): Recipe[] {
  const query = options.query ?? ''
  const ingredient = options.ingredient ?? ''
  return [...entries]
    .map((entry) => ({
      recipe: entry.recipe,
      score: scoreIndexedRecipeSearch(entry, query, ingredient),
    }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      return a.recipe.name.localeCompare(b.recipe.name, 'ja')
    })
    .map(({ recipe }) => recipe)
}

function entryMatchesIngredientTerm(
  entry: RecipeSearchIndexEntry,
  term: string
): boolean {
  const qs = queryVariants(term)
  if (qs.length === 0) return true
  return entry.ingredientVariantGroups.some((group) =>
    qs.some((q) => group.some((v) => v.includes(q)))
  )
}

export function indexMatchesText(entry: RecipeSearchIndexEntry, query: string): boolean {
  const terms = splitSearchTerms(query)
  if (terms.length === 0) return true
  return terms.every((term) => {
    const qs = queryVariants(term)
    return qs.some((q) => entry.textVariants.some((v) => v.includes(q)))
  })
}

export function indexMatchesIngredient(entry: RecipeSearchIndexEntry, query: string): boolean {
  const terms = splitSearchTerms(query)
  if (terms.length === 0) return true
  return terms.every((term) => entryMatchesIngredientTerm(entry, term))
}

export function filterIndexedRecipes(
  index: RecipeSearchIndexEntry[],
  options: { query?: string; ingredient?: string }
): Recipe[] {
  const matched = index.filter((entry) => {
    if (options.query && !indexMatchesText(entry, options.query)) return false
    if (options.ingredient && !indexMatchesIngredient(entry, options.ingredient)) {
      return false
    }
    return true
  })
  return sortIndexedRecipesBySearch(matched, options)
}
