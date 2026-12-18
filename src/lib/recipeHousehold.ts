import type { Recipe } from '../types'

/** SNS・ダイエット寄りのレシピ。検索では残し、自動配置と候補の初期表示からは外す */
const NICHE_IDS = new Set([
  't1',
  't3',
  't4',
  't11',
  't12',
  't14',
  't15',
  't16',
  't23',
  't25',
  't26',
  't27',
  't29',
  't30',
  'h7',
  'h9',
  'h13',
  'h15',
  'h17',
  'h18',
  'h22',
  'e8',
  'e11',
  'e12',
  'e13',
  'e14',
  'k15',
  'y5',
  'y20',
  'y27',
  'y30',
  't13',
  'h1',
  'h30',
])

function recipeNameKey(name: string): string {
  return name.replace(/[（(][^）)]*[）)]/g, '').trim()
}

const REMOVED_GENRES = new Set<Recipe['genre']>(['韓国料理', 'エスニック'])

export function isNicheRecipe(recipe: Recipe): boolean {
  return NICHE_IDS.has(recipe.id)
}

/** 候補・自動配置・検索から出さないジャンル */
export function isRemovedGenre(recipe: Recipe): boolean {
  return REMOVED_GENRES.has(recipe.genre)
}

const CORE_DINNER_NAMES = [
  '肉じゃが',
  '生姜焼き',
  'しょうが焼き',
  '唐揚げ',
  'カレーライス',
  'チキンカレー',
  'カツカレー',
  'ハンバーグ',
  '餃子',
  '麻婆豆腐',
  '親子丼',
  '牛丼',
  'カツ丼',
  '鮭の塩焼き',
  '鯖の味噌煮',
  'お好み焼き',
  'チキン南蛮',
  'コロッケ',
  'ビーフシチュー',
  '回鍋肉',
  '野菜炒め',
  '焼きそば',
  'チャーハン',
  '天ぷら',
  '豚汁',
  '筑前煮',
  'きんぴら',
  'ポテトサラダ',
  'おひたし',
  'ひじき',
  'ナポリタン',
  'カルボナーラ',
  'ミートソース',
  '青椒肉絲',
  '酢豚',
  'すき焼き',
  '焼きうどん',
  '天津飯',
  '焼売',
  'ピーマンの肉詰め',
  'ポークソテー',
  '豚バラ大根',
  'ぶり大根',
]

export function isStapleRecipe(recipe: Recipe): boolean {
  return !isNicheRecipe(recipe)
}

export function isCoreDinnerRecipe(recipe: Recipe): boolean {
  if (isNicheRecipe(recipe)) return false
  return CORE_DINNER_NAMES.some((name) => recipe.name.includes(name))
}

export { recipeNameKey }
