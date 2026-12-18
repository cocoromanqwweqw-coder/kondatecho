import { resolveRecipe } from './recipeResolver'
import type { AppState, DishRole, HealthTag, Recipe } from '../types'
import { DAYS, DISH_ROLES } from '../types'
import {
  getCandidateRecipes,
  getMissingIngredients,
  getRecipeDuplicateKey,
  getSlot,
  ingredientMatch,
} from './mealPlanner'
import { enrichRecipeHealth } from './recipeHealth'
import { getRecipeLinks } from './recipeLinks'

const MEAL = '夜' as const

export type NutrientKey =
  | 'たんぱく質'
  | '野菜・食物繊維'
  | 'カルシウム'
  | '鉄分'
  | 'ビタミンC'
  | '炭水化物'

export interface NutritionEstimate {
  calories: number
  proteinG: number
  fatG: number
  carbsG: number
  saltG: number
  sugarG: number
  fiberHint: number
  calciumHint: number
  ironHint: number
  vitaminCHint: number
}

export interface DayInsight {
  recipes: { role: DishRole; recipe: Recipe | undefined }[]
  filled: number
  emptyRoles: DishRole[]
  totalMinutes: number
  parallelHint: string
  difficultyBias: string | null
  nutrition: NutritionEstimate
  pfc: { proteinPct: number; fatPct: number; carbsPct: number }
  /** カロリー計算にご飯を含めているか */
  riceIncluded: boolean
  /** ご飯分を加算したか */
  riceAddedToNutrition: boolean
  missingNutrients: NutrientKey[]
  healthTags: HealthTag[]
  missingIngredients: string[]
  wantToUseHits: { name: string; inRecipes: string[] }[]
  genreBias: string | null
  duplicateRecipes: { recipeId: string; name: string; otherDays: number[] }[]
  prepTips: string[]
  suggestFill: { role: DishRole; recipe: Recipe }[]
  links: { recipeName: string; label: string; url: string }[]
}

const PROTEIN_KW = [
  '鶏', '豚', '牛', '卵', '豆腐', '厚揚げ', 'エビ', 'サーモン', 'サバ', 'イワシ',
  'ツナ', '白身魚', '合い挽き', '納豆', 'チーズ', 'ヨーグルト', '牛乳',
]
const VEG_KW = [
  '玉ねぎ', 'にんじん', 'キャベツ', 'ピーマン', 'トマト', 'なす', '白菜',
  'ほうれん草', 'もやし', '貝割れ', 'かいわれ', 'ブロッコリー', 'きゅうり', '大根', 'ごぼう', 'レタス',
  'きのこ', 'わかめ', 'ねぎ', 'パプリカ', 'オクラ', 'アスパラ', '小松菜',
]
const CARB_KW = ['ご飯', '米', 'パン', 'パスタ', 'うどん', 'ラーメン', 'そば', 'じゃがいも', '餅', '麺']
const FAT_KW = ['油', 'バター', 'アボカド', 'ナッツ', 'チーズ', 'ごま油', 'マヨ', '生クリーム']
const CALCIUM_KW = ['牛乳', 'ヨーグルト', 'チーズ', '小松菜', '豆腐', 'しらす', 'わかめ', 'ごま']
const IRON_KW = ['レバー', 'ほうれん草', 'あさり', '牛肉', '納豆', 'ひじき']
const VITC_KW = ['レモン', 'オレンジ', 'ブロッコリー', 'ピーマン', 'キウイ', 'いちご', 'キャベツ']
const SALT_KW = ['醤油', '塩', '味噌', 'めんつゆ', 'コンソメ', 'ケチャップ', 'ソース', 'ハム']
const SUGAR_KW = ['砂糖', 'みりん', 'はちみつ', 'ケチャップ', 'あん', 'ジャム']
const ZINC_KW = [
  '牡蠣',
  'レバー',
  '牛肉',
  'チーズ',
  '納豆',
  '煮干し',
  'うなぎ',
  'カニ',
  '蟹',
  'ごま',
  'ナッツ',
  'カシュー',
  'するめ',
  'ほたて',
  '帆立',
  'あさり',
  '卵',
  'のり',
  '海苔',
  'しらす',
]
const PROTEIN_PICK_KW = [
  ...PROTEIN_KW,
  '鮭',
  'さけ',
  'さば',
  'ぶり',
  'マグロ',
  'たら',
  'タラ',
  'いか',
  'イカ',
  'たこ',
  'タコ',
  'しらす',
  '魚',
]

export const NUTRIENT_LOOKUPS = [
  {
    id: 'たんぱく質',
    label: 'たんぱく質',
    ingredients: ['鶏ささみ', '鶏むね肉', '牛肉', '鮭', 'ぶり', 'さば', '豚肉', 'いわし', 'ツナ', '豚ひき肉', 'えび', '合い挽き肉', '鶏もも肉', '納豆', '卵', '厚揚げ', '豆腐', 'あさり'],
  },
  {
    id: '脂質',
    label: '脂質',
    ingredients: ['バター', 'マヨネーズ', 'ナッツ', 'ごま', '生クリーム', '豚バラ肉', 'チーズ', 'さんま', 'うなぎ', 'アボカド', 'さば', '牛肉', '鶏もも肉', '卵'],
  },
  {
    id: '野菜',
    label: '野菜',
    ingredients: ['ごぼう', 'オクラ', 'きのこ', 'ブロッコリー', 'ほうれん草', 'カリフラワー', '春菊', 'にら', 'いんげん', '長ねぎ', 'にんじん', 'かぼちゃ', '小松菜', 'ピーマン', '貝割れ', 'なす', 'アスパラ', 'れんこん', 'キャベツ', '玉ねぎ', '大根', 'もやし', 'チンゲン菜', '白菜', 'レタス', 'トマト', 'きゅうり'],
  },
  {
    id: 'カルシウム',
    label: 'カルシウム',
    ingredients: ['煮干し', '桜えび', 'ひじき', 'ごま', 'チーズ', 'しらす', 'わかめ', 'いわし', '厚揚げ', '水菜', '小松菜', 'ヨーグルト', '牛乳', '春菊', '豆腐', '納豆'],
  },
  {
    id: '鉄分',
    label: '鉄分',
    ingredients: ['レバー', 'ひじき', 'ごま', 'しじみ', 'あさり', '納豆', '小松菜', '厚揚げ', '牛肉', 'かつお', 'ほうれん草', 'いわし', '卵', '豚肉', 'まぐろ'],
  },
  {
    id: 'ビタミンC',
    label: 'ビタミンC',
    ingredients: ['パプリカ', 'ブロッコリー', 'レモン', 'ピーマン', 'キウイ', 'いちご', 'カリフラワー', 'キャベツ', 'オレンジ', '小松菜', 'じゃがいも', 'みかん', 'さつまいも', '白菜', 'トマト'],
  },
  {
    id: '亜鉛',
    label: '亜鉛',
    ingredients: ['牡蠣', '煮干し', 'レバー', 'ごま', 'カシューナッツ', '牛肉', 'チーズ', 'ナッツ', 'うなぎ', '豚肉', '納豆', 'いわし', '鶏もも肉', '卵', '豆腐'],
  },
  {
    id: '炭水化物',
    label: '炭水化物',
    ingredients: ['そうめん', 'パスタ', 'そば', 'うどん', 'ラーメン', 'もち', 'パン', '焼きそば麺', 'ご飯', 'さつまいも', 'かぼちゃ', 'じゃがいも', 'とうもろこし'],
  },
] as const

export type NutrientLookupId = (typeof NUTRIENT_LOOKUPS)[number]['id']

const MISSING_TO_LOOKUP: Record<NutrientKey, NutrientLookupId> = {
  たんぱく質: 'たんぱく質',
  '野菜・食物繊維': '野菜',
  カルシウム: 'カルシウム',
  鉄分: '鉄分',
  ビタミンC: 'ビタミンC',
  炭水化物: '炭水化物',
}

export function lookupIdForNutrient(key: NutrientKey): NutrientLookupId {
  return MISSING_TO_LOOKUP[key]
}

export function lookupIdForGapLabel(label: string): NutrientLookupId | null {
  if (label in MISSING_TO_LOOKUP) return MISSING_TO_LOOKUP[label as NutrientKey]
  if (label === '野菜' || label === '葉もの' || label === 'にんじん' || label === 'ブロッコリー' || label === 'トマト') {
    return '野菜'
  }
  return null
}

export function ingredientsForLookup(id: NutrientLookupId): readonly string[] {
  return NUTRIENT_LOOKUPS.find((row) => row.id === id)?.ingredients ?? []
}

export const NUTRIENT_PICKS = ['タンパク質', '脂質', 'カルシウム', 'ビタミンC', '亜鉛'] as const

export type NutrientPick = (typeof NUTRIENT_PICKS)[number]

const NUTRIENT_PICK_KEYWORDS: Record<NutrientPick, string[]> = {
  タンパク質: PROTEIN_PICK_KW,
  脂質: FAT_KW,
  カルシウム: [...CALCIUM_KW, '厚揚げ', 'いりこ', '煮干し', 'いわし', 'イワシ'],
  ビタミンC: [...VITC_KW, 'パプリカ'],
  亜鉛: ZINC_KW,
}

function nutrientKeywordHits(recipe: Recipe, pick: NutrientPick): number {
  const texts = [recipe.name, ...recipe.ingredients]
  return NUTRIENT_PICK_KEYWORDS[pick].filter((keyword) =>
    texts.some((text) => text.includes(keyword))
  ).length
}

/** 材料名からの目安。その栄養を取りやすい料理か */
export function recipeMatchesNutrient(recipe: Recipe, pick: NutrientPick): boolean {
  return nutrientKeywordHits(recipe, pick) > 0
}

/** 選んだ栄養の多い順。大きいほど多い */
export function nutrientAmount(recipe: Recipe, pick: NutrientPick): number {
  const nutrition = estimateRecipeNutrition(recipe)
  const hits = nutrientKeywordHits(recipe, pick)
  switch (pick) {
    case 'タンパク質':
      return nutrition.proteinG * 100 + hits
    case '脂質':
      return nutrition.fatG * 100 + hits
    case 'カルシウム':
      return nutrition.calciumHint * 100 + hits
    case 'ビタミンC':
      return nutrition.vitaminCHint * 100 + hits
    case '亜鉛':
      return hits
  }
}

/** 茶碗1杯（約150g）の目安 */
export const RICE_BOWL_NUTRITION: NutritionEstimate = {
  calories: 250,
  proteinG: 4,
  fatG: 1,
  carbsG: 55,
  saltG: 0,
  sugarG: 0,
  fiberHint: 0,
  calciumHint: 0,
  ironHint: 0,
  vitaminCHint: 0,
}

function hasAny(ings: string[], kws: string[]): boolean {
  return ings.some((i) => kws.some((k) => i.includes(k)))
}

function countAny(ings: string[], kws: string[]): number {
  return ings.filter((i) => kws.some((k) => i.includes(k))).length
}

function sumNutrition(estimates: NutritionEstimate[]): NutritionEstimate {
  const base: NutritionEstimate = {
    calories: 0,
    proteinG: 0,
    fatG: 0,
    carbsG: 0,
    saltG: 0,
    sugarG: 0,
    fiberHint: 0,
    calciumHint: 0,
    ironHint: 0,
    vitaminCHint: 0,
  }
  for (const e of estimates) {
    base.calories += e.calories
    base.proteinG += e.proteinG
    base.fatG += e.fatG
    base.carbsG += e.carbsG
    base.saltG += e.saltG
    base.sugarG += e.sugarG
    base.fiberHint += e.fiberHint
    base.calciumHint += e.calciumHint
    base.ironHint += e.ironHint
    base.vitaminCHint += e.vitaminCHint
  }
  return {
    calories: Math.round(base.calories),
    proteinG: Math.round(base.proteinG),
    fatG: Math.round(base.fatG),
    carbsG: Math.round(base.carbsG),
    saltG: Math.round(base.saltG * 10) / 10,
    sugarG: Math.round(base.sugarG),
    fiberHint: base.fiberHint,
    calciumHint: base.calciumHint,
    ironHint: base.ironHint,
    vitaminCHint: base.vitaminCHint,
  }
}

/** 献立に主食・麺類などの炭水化物が既に含まれるか */
export function planIncludesStapleCarbs(recipes: Recipe[]): boolean {
  return recipes.some((recipe) => {
    if (recipe.dishRole === '主食') return true
    return hasAny(recipe.ingredients, CARB_KW)
  })
}

/** ご飯をカロリーに含めるか（未設定時はご飯あり） */
export function resolveDayRiceIncluded(
  state: AppState,
  dayIndex: number,
  _filledRecipes: Recipe[]
): boolean {
  const explicit = state.dayRiceIncluded?.[dayIndex]
  if (explicit !== undefined) return explicit
  return true
}

export function applyRiceToNutrition(
  nutrition: NutritionEstimate,
  includeRice: boolean
): { nutrition: NutritionEstimate; riceAdded: boolean } {
  if (!includeRice) {
    return { nutrition, riceAdded: false }
  }
  return {
    nutrition: sumNutrition([nutrition, RICE_BOWL_NUTRITION]),
    riceAdded: true,
  }
}

export function estimateDayNutrition(state: AppState, dayIndex: number): NutritionEstimate {
  const filledRecipes = DISH_ROLES.flatMap((role) => {
    const slot = getSlot(state.weeklyPlan, dayIndex, MEAL, role)
    const raw = slot ? resolveRecipe(slot.recipeId, state.customRecipes) : undefined
    return raw ? [enrichRecipeHealth(raw)] : []
  })
  const base = sumNutrition(filledRecipes.map(estimateRecipeNutrition))
  const includeRice = resolveDayRiceIncluded(state, dayIndex, filledRecipes)
  return applyRiceToNutrition(base, includeRice).nutrition
}

function calcPfc(nutrition: NutritionEstimate): DayInsight['pfc'] {
  const proteinCal = nutrition.proteinG * 4
  const fatCal = nutrition.fatG * 9
  const carbsCal = nutrition.carbsG * 4
  const total = proteinCal + fatCal + carbsCal || 1
  return {
    proteinPct: Math.round((proteinCal / total) * 100),
    fatPct: Math.round((fatCal / total) * 100),
    carbsPct: Math.round((carbsCal / total) * 100),
  }
}

export function estimateRecipeNutrition(recipe: Recipe): NutritionEstimate {
  const ings = recipe.ingredients
  const role = recipe.dishRole ?? '主菜'
  const tags = recipe.healthTags ?? []

  let calories = role === '主食' ? 280 : role === '主菜' ? 320 : 120
  let proteinG = role === '主菜' ? 18 : role === '主食' ? 6 : 4
  let fatG = role === '主菜' ? 14 : role === '副菜' ? 5 : 3
  let carbsG = role === '主食' ? 55 : role === '主菜' ? 12 : 10
  let saltG = 1.2
  let sugarG = 2
  let fiberHint = countAny(ings, VEG_KW)
  let calciumHint = countAny(ings, CALCIUM_KW)
  let ironHint = countAny(ings, IRON_KW)
  let vitaminCHint = countAny(ings, VITC_KW)

  if (hasAny(ings, PROTEIN_KW)) {
    proteinG += 10
    calories += 60
  }
  if (hasAny(ings, CARB_KW)) {
    carbsG += 25
    calories += 100
  }
  if (hasAny(ings, FAT_KW)) {
    fatG += 8
    calories += 70
  }
  if (hasAny(ings, VEG_KW)) {
    calories += 20
    fiberHint += 1
  }
  saltG += countAny(ings, SALT_KW) * 0.6
  sugarG += countAny(ings, SUGAR_KW) * 1.5

  if (tags.includes('低カロリー')) calories = Math.round(calories * 0.75)
  if (tags.includes('高タンパク')) proteinG += 8
  if (tags.includes('低糖質')) {
    carbsG = Math.round(carbsG * 0.55)
    sugarG = Math.round(sugarG * 0.6)
  }

  return {
    calories: Math.round(calories),
    proteinG: Math.round(proteinG),
    fatG: Math.round(fatG),
    carbsG: Math.round(carbsG),
    saltG: Math.round(saltG * 10) / 10,
    sugarG: Math.round(sugarG),
    fiberHint,
    calciumHint,
    ironHint,
    vitaminCHint,
  }
}

export function formatOtherDays(dayIndexes: number[]): string {
  const unique = [...new Set(dayIndexes)].sort((a, b) => a - b)
  return unique.map((i) => DAYS[i]).join('・')
}

export function buildDayInsight(state: AppState, dayIndex: number): DayInsight {
  const inventoryNames = state.inventory.map((i) => i.name)

  const recipes: DayInsight['recipes'] = DISH_ROLES.map((role) => {
    const slot = getSlot(state.weeklyPlan, dayIndex, MEAL, role)
    const raw = slot ? resolveRecipe(slot.recipeId, state.customRecipes) : undefined
    const recipe = raw ? enrichRecipeHealth(raw) : undefined
    return { role, recipe }
  })

  const filledRecipes = recipes.flatMap((entry) => (entry.recipe ? [entry.recipe] : []))
  const filled = filledRecipes.length
  const emptyRoles = recipes.filter((entry) => !entry.recipe).map((entry) => entry.role)

  const totalMinutes = filledRecipes.reduce((sum, recipe) => sum + recipe.cookingTime, 0)
  const maxMinutes = filledRecipes.length > 0 ? Math.max(...filledRecipes.map((r) => r.cookingTime)) : 0
  const parallelHint =
    filled >= 2 && totalMinutes > maxMinutes + 10
      ? `並行調理なら約${maxMinutes}分`
      : filled > 0
        ? `順番に作ると約${totalMinutes}分`
        : 'レシピを選ぶと目安が出ます'

  const hardCount = filledRecipes.filter((r) => r.difficulty === 'やや手間').length
  const easyCount = filledRecipes.filter((r) => r.difficulty === '簡単').length
  let difficultyBias: string | null = null
  if (hardCount >= 2) difficultyBias = 'やや手間なメニューが多め'
  else if (filled > 0 && easyCount === filled) difficultyBias = 'さっと作れそう'

  const nutritionBase = sumNutrition(filledRecipes.map(estimateRecipeNutrition))
  const riceIncluded = resolveDayRiceIncluded(state, dayIndex, filledRecipes)
  const { nutrition, riceAdded } = applyRiceToNutrition(nutritionBase, riceIncluded)
  const pfc = calcPfc(nutrition)

  const missingNutrients: NutrientKey[] = []
  if (filled > 0) {
    if (nutrition.proteinG < 20) missingNutrients.push('たんぱく質')
    if (nutrition.fiberHint < 2) missingNutrients.push('野菜・食物繊維')
    if (nutrition.calciumHint < 1) missingNutrients.push('カルシウム')
    if (nutrition.ironHint < 1) missingNutrients.push('鉄分')
    if (nutrition.vitaminCHint < 1) missingNutrients.push('ビタミンC')
    const hasStaple = recipes.some((entry) => entry.role === '主食' && entry.recipe)
    if (!hasStaple && !riceIncluded && nutrition.carbsG < 35) {
      missingNutrients.push('炭水化物')
    }
  }

  const healthTags = [...new Set(filledRecipes.flatMap((recipe) => recipe.healthTags ?? []))]

  const missingIngredients = [
    ...new Set(filledRecipes.flatMap((recipe) => getMissingIngredients(recipe, inventoryNames))),
  ]

  const wantToUseHits = state.inventory
    .filter((item) => item.wantToUse)
    .map((item) => ({
      name: item.name,
      inRecipes: filledRecipes
        .filter((recipe) =>
          recipe.ingredients.some((ing) => ingredientMatch(ing, item.name))
        )
        .map((recipe) => recipe.name),
    }))
    .filter((hit) => hit.inRecipes.length > 0)

  const genres = filledRecipes.map((recipe) => recipe.genre)
  const genreBias =
    genres.length > 0 && genres.every((genre) => genre === genres[0]) ? genres[0] : null

  const duplicateRecipes: DayInsight['duplicateRecipes'] = []
  for (const recipe of filledRecipes) {
    const key = getRecipeDuplicateKey(recipe.name)
    const otherDays = [
      ...new Set(
        state.weeklyPlan
          .filter((slot) => {
            if (slot.dayIndex === dayIndex) return false
            const other = resolveRecipe(slot.recipeId, state.customRecipes ?? [])
            return other != null && getRecipeDuplicateKey(other.name) === key
          })
          .map((slot) => slot.dayIndex)
      ),
    ]
    if (otherDays.length > 0) {
      duplicateRecipes.push({ recipeId: recipe.id, name: recipe.name, otherDays })
    }
  }

  const prepTips: string[] = []
  if (filled >= 2 && totalMinutes > maxMinutes + 10) {
    prepTips.push('副菜や汁物は主菜と並行して進められます')
  }
  if (difficultyBias) prepTips.push(difficultyBias)
  if (totalMinutes >= 60) prepTips.push('時間に余裕のある日がおすすめです')
  const longest = filledRecipes.find((recipe) => recipe.cookingTime >= 40)
  if (longest) prepTips.push(`${longest.name}は先に下ごしらえを`)

  const usedIds = new Set(state.weeklyPlan.map((slot) => slot.recipeId))
  const usedDuplicateKeys = new Set(
    state.weeklyPlan
      .map((slot) => resolveRecipe(slot.recipeId, state.customRecipes ?? []))
      .filter((r): r is Recipe => !!r)
      .map((r) => getRecipeDuplicateKey(r.name))
  )
  const suggestFill: DayInsight['suggestFill'] = []
  for (const role of emptyRoles) {
    const candidate = getCandidateRecipes(role, state, dayIndex, 8).find(
      (recipe) =>
        !usedIds.has(recipe.id) &&
        !usedDuplicateKeys.has(getRecipeDuplicateKey(recipe.name))
    )
    if (candidate) {
      suggestFill.push({ role, recipe: enrichRecipeHealth(candidate) })
    }
  }

  const links = filledRecipes.flatMap((recipe) =>
    getRecipeLinks(recipe).map((link) => ({
      recipeName: recipe.name,
      label: link.label,
      url: link.url,
    }))
  )

  return {
    recipes,
    filled,
    emptyRoles,
    totalMinutes,
    parallelHint,
    difficultyBias,
    nutrition,
    pfc,
    riceIncluded,
    riceAddedToNutrition: riceAdded,
    missingNutrients,
    healthTags,
    missingIngredients,
    wantToUseHits,
    genreBias,
    duplicateRecipes,
    prepTips,
    suggestFill,
    links,
  }
}

export type DayGapMark = {
  emoji: string
  label: string
}

const NUTRIENT_EMOJI: Record<NutrientKey, string> = {
  'たんぱく質': '🥚',
  '野菜・食物繊維': '🥬',
  'カルシウム': '🥛',
  '鉄分': '🫘',
  'ビタミンC': '🍋',
  '炭水化物': '🍚',
}

const VEG_GAPS: { emoji: string; label: string; keywords: string[] }[] = [
  { emoji: '🥬', label: '葉もの', keywords: ['キャベツ', '白菜', 'レタス', 'ほうれん草', '小松菜'] },
  { emoji: '🥕', label: 'にんじん', keywords: ['にんじん'] },
  { emoji: '🥦', label: 'ブロッコリー', keywords: ['ブロッコリー', 'ピーマン'] },
  { emoji: '🍅', label: 'トマト', keywords: ['トマト'] },
]

function listDayGapMarks(state: AppState, dayIndex: number): DayGapMark[] {
  const filled = DISH_ROLES.flatMap((role) => {
    const slot = getSlot(state.weeklyPlan, dayIndex, MEAL, role)
    const raw = slot ? resolveRecipe(slot.recipeId, state.customRecipes) : undefined
    return raw ? [enrichRecipeHealth(raw)] : []
  })
  if (filled.length === 0) return []

  const nutrition = estimateDayNutrition(state, dayIndex)
  const missing: NutrientKey[] = []
  if (nutrition.proteinG < 20) missing.push('たんぱく質')
  if (nutrition.fiberHint < 2) missing.push('野菜・食物繊維')
  if (nutrition.calciumHint < 1) missing.push('カルシウム')
  if (nutrition.ironHint < 1) missing.push('鉄分')
  if (nutrition.vitaminCHint < 1) missing.push('ビタミンC')
  const riceIncluded = resolveDayRiceIncluded(state, dayIndex, filled)
  const hasStaple = filled.some((recipe) => recipe.dishRole === '主食')
  if (!hasStaple && !riceIncluded && nutrition.carbsG < 35) missing.push('炭水化物')

  const ingredients = filled.flatMap((recipe) => recipe.ingredients)
  const marks: DayGapMark[] = []
  if (missing.includes('野菜・食物繊維')) {
    const veg = VEG_GAPS.find(
      (gap) => !ingredients.some((ing) => gap.keywords.some((k) => ing.includes(k)))
    )
    marks.push(veg ?? { emoji: '🥬', label: '野菜' })
  }
  for (const key of missing) {
    if (key === '野菜・食物繊維') continue
    marks.push({ emoji: NUTRIENT_EMOJI[key], label: key })
  }
  return marks
}

/** 予備枠用。その日の献立で足りていない野菜・栄養を最大2つ */
export function getDayGapMarks(state: AppState, dayIndex: number): DayGapMark[] {
  return listDayGapMarks(state, dayIndex).slice(0, 2)
}

export type WeekGapStat = {
  emoji: string
  label: string
  days: number[]
}

export type WeekNutritionSummary = {
  plannedDays: number
  filledSlots: number
  avgCalories: number | null
  avgProteinG: number | null
  gaps: WeekGapStat[]
  balancedDays: number[]
}

/** 献立がある日の不足と、週の目安 */
export function getWeekNutritionSummary(state: AppState): WeekNutritionSummary {
  const gaps = new Map<string, WeekGapStat>()
  const balancedDays: number[] = []
  let plannedDays = 0
  let filledSlots = 0
  let calories = 0
  let proteinG = 0

  for (let dayIndex = 0; dayIndex < 7; dayIndex += 1) {
    const filled = DISH_ROLES.flatMap((role) => {
      const slot = getSlot(state.weeklyPlan, dayIndex, MEAL, role)
      return slot ? [slot] : []
    })
    if (filled.length === 0) continue
    plannedDays += 1
    filledSlots += filled.length
    const nutrition = estimateDayNutrition(state, dayIndex)
    calories += nutrition.calories
    proteinG += nutrition.proteinG

    const allMarks = listDayGapMarks(state, dayIndex)
    if (allMarks.length === 0) balancedDays.push(dayIndex)
    for (const mark of allMarks) {
      const current = gaps.get(mark.label) ?? { emoji: mark.emoji, label: mark.label, days: [] }
      current.days.push(dayIndex)
      gaps.set(mark.label, current)
    }
  }

  return {
    plannedDays,
    filledSlots,
    avgCalories: plannedDays > 0 ? Math.round(calories / plannedDays) : null,
    avgProteinG: plannedDays > 0 ? Math.round(proteinG / plannedDays) : null,
    gaps: [...gaps.values()].sort((a, b) => b.days.length - a.days.length),
    balancedDays,
  }
}
