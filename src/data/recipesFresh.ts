import type { Recipe } from '../types'

/** 家庭の定番。材料が料理に合うものだけ */
export const RECIPES_FRESH: Recipe[] = [
  {
    "id": "f1",
    "name": "白米ごはん",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "米"
    ],
    "cookingTime": 40,
    "difficulty": "簡単",
    "description": "毎日の白米"
  },
  {
    "id": "f2",
    "name": "麦ごはん",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "米",
      "押し麦"
    ],
    "cookingTime": 45,
    "difficulty": "簡単",
    "description": "押し麦を混ぜたご飯"
  },
  {
    "id": "f3",
    "name": "鮭おにぎり",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "米",
      "鮭",
      "のり"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "鮭を包んだおにぎり"
  },
  {
    "id": "f4",
    "name": "梅おにぎり",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "米",
      "梅干し",
      "のり"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "梅干しのおにぎり"
  },
  {
    "id": "f5",
    "name": "昆布おにぎり",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "米",
      "昆布",
      "のり"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "昆布を包んだおにぎり"
  },
  {
    "id": "f6",
    "name": "卵かけご飯",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "卵",
      "醤油",
      "のり"
    ],
    "cookingTime": 5,
    "difficulty": "簡単",
    "description": "卵をかけたご飯"
  },
  {
    "id": "f7",
    "name": "納豆ごはん",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "納豆",
      "長ねぎ",
      "醤油"
    ],
    "cookingTime": 5,
    "difficulty": "簡単",
    "description": "納豆をのせるご飯"
  },
  {
    "id": "f8",
    "name": "しらすおろし丼",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "しらす",
      "大根",
      "醤油"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "しらすと大根おろし"
  },
  {
    "id": "f9",
    "name": "鶏そぼろ丼",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "鶏ひき肉",
      "卵",
      "醤油",
      "砂糖"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "甘辛そぼろと卵"
  },
  {
    "id": "f10",
    "name": "三色丼",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "鶏ひき肉",
      "卵",
      "いんげん"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "そぼろ・卵・いんげん"
  },
  {
    "id": "f11",
    "name": "鮭茶漬け",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "鮭",
      "のり",
      "茶"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "焼き鮭の茶漬け"
  },
  {
    "id": "f12",
    "name": "梅茶漬け",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "梅干し",
      "のり",
      "茶"
    ],
    "cookingTime": 5,
    "difficulty": "簡単",
    "description": "梅の茶漬け"
  },
  {
    "id": "f13",
    "name": "卵雑炊",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "卵",
      "長ねぎ",
      "だし"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "残りのご飯で雑炊"
  },
  {
    "id": "f14",
    "name": "かけうどん",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "うどん",
      "だし",
      "長ねぎ",
      "かまぼこ"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "温かいかけうどん"
  },
  {
    "id": "f15",
    "name": "きつねうどん",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "うどん",
      "油揚げ",
      "だし",
      "長ねぎ"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "油揚げをのせたうどん"
  },
  {
    "id": "f16",
    "name": "肉うどん",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "うどん",
      "牛肉",
      "だし",
      "長ねぎ"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "牛肉入りうどん"
  },
  {
    "id": "f17",
    "name": "かけそば",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "そば",
      "だし",
      "長ねぎ",
      "かまぼこ"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "温かいかけそば"
  },
  {
    "id": "f18",
    "name": "月見そば",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "そば",
      "卵",
      "だし",
      "のり"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "卵を落としたそば"
  },
  {
    "id": "f19",
    "name": "そうめん",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "そうめん",
      "めんつゆ",
      "長ねぎ",
      "しょうが"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "冷たいそうめん"
  },
  {
    "id": "f20",
    "name": "にゅうめん",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "そうめん",
      "だし",
      "かまぼこ",
      "長ねぎ"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "温かいそうめん"
  },
  {
    "id": "f21",
    "name": "ぶりの照り焼き",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "ぶり",
      "醤油",
      "みりん",
      "生姜"
    ],
    "cookingTime": 20,
    "difficulty": "普通",
    "description": "甘辛の照り焼き"
  },
  {
    "id": "f22",
    "name": "さわらの塩焼き",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "さわら",
      "塩",
      "大根",
      "レモン"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "白身の塩焼き"
  },
  {
    "id": "f23",
    "name": "あじの開き",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "アジ",
      "塩",
      "大根",
      "ご飯"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "干物の焼き魚"
  },
  {
    "id": "f24",
    "name": "かれいの煮付け",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "カレイ",
      "醤油",
      "みりん",
      "生姜",
      "砂糖"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "甘辛く煮たかれい"
  },
  {
    "id": "f25",
    "name": "たらのみぞれ煮",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "たら",
      "大根",
      "醤油",
      "みりん",
      "生姜"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "大根おろしで煮る"
  },
  {
    "id": "f26",
    "name": "いわしの煮付け",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "イワシ",
      "醤油",
      "みりん",
      "生姜",
      "砂糖"
    ],
    "cookingTime": 20,
    "difficulty": "普通",
    "description": "小魚の甘辛煮"
  },
  {
    "id": "f27",
    "name": "さんまの塩焼き",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "サンマ",
      "塩",
      "大根",
      "すだち"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "脂の乗った焼き魚"
  },
  {
    "id": "f28",
    "name": "鮭のちゃんちゃん焼き",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "鮭",
      "キャベツ",
      "味噌",
      "玉ねぎ",
      "もやし"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "味噌だれの鮭と野菜"
  },
  {
    "id": "f29",
    "name": "鶏むねの塩焼き",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "鶏むね肉",
      "塩",
      "レモン",
      "キャベツ"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "塩だけのむね肉"
  },
  {
    "id": "f30",
    "name": "鶏手羽の煮込み",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "鶏手羽",
      "醤油",
      "砂糖",
      "生姜",
      "卵"
    ],
    "cookingTime": 40,
    "difficulty": "普通",
    "description": "甘辛く煮た手羽"
  },
  {
    "id": "f31",
    "name": "豚こま白菜",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "豚こま肉",
      "白菜",
      "醤油",
      "生姜",
      "長ねぎ"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "白菜と豚肉の煮物"
  },
  {
    "id": "f32",
    "name": "豚バラ大根",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "豚バラ肉",
      "大根",
      "醤油",
      "みりん",
      "生姜"
    ],
    "cookingTime": 35,
    "difficulty": "普通",
    "description": "大根に味を含ませる"
  },
  {
    "id": "f33",
    "name": "肉豆腐",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "牛肉",
      "豆腐",
      "長ねぎ",
      "醤油",
      "砂糖"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "牛肉と豆腐の煮物"
  },
  {
    "id": "f34",
    "name": "すき煮",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "牛肉",
      "白菜",
      "春菊",
      "豆腐",
      "醤油",
      "砂糖"
    ],
    "cookingTime": 30,
    "difficulty": "普通",
    "description": "割り下で煮る鍋"
  },
  {
    "id": "f35",
    "name": "鶏ときのこの煮込み",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "鶏もも肉",
      "きのこ",
      "醤油",
      "みりん",
      "長ねぎ"
    ],
    "cookingTime": 25,
    "difficulty": "簡単",
    "description": "きのこの出汁で煮る"
  },
  {
    "id": "f36",
    "name": "ぶり大根",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "ぶり",
      "大根",
      "醤油",
      "みりん",
      "生姜"
    ],
    "cookingTime": 40,
    "difficulty": "普通",
    "description": "冬の定番煮物"
  },
  {
    "id": "f37",
    "name": "かつおのたたき",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "カツオ",
      "長ねぎ",
      "しょうが",
      "醤油"
    ],
    "cookingTime": 15,
    "difficulty": "普通",
    "description": "薬味で食べるたたき"
  },
  {
    "id": "f38",
    "name": "白身魚の煮付け",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "白身魚",
      "醤油",
      "みりん",
      "生姜"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "甘辛の煮魚"
  },
  {
    "id": "f39",
    "name": "豚のねぎ塩焼き",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "豚肉",
      "長ねぎ",
      "塩",
      "キャベツ",
      "レモン"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "ねぎ塩だれの豚肉"
  },
  {
    "id": "f40",
    "name": "和風ステーキ",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "牛肉",
      "醤油",
      "大根",
      "にんにく"
    ],
    "cookingTime": 20,
    "difficulty": "普通",
    "description": "大根おろしを添える"
  },
  {
    "id": "f41",
    "name": "鶏つくね",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "鶏ひき肉",
      "長ねぎ",
      "醤油",
      "卵",
      "キャベツ"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "甘辛だれのつくね"
  },
  {
    "id": "f42",
    "name": "厚揚げひき肉",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "厚揚げ",
      "鶏ひき肉",
      "長ねぎ",
      "醤油",
      "みりん"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "甘辛あんの厚揚げ"
  },
  {
    "id": "f43",
    "name": "さば缶大根",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "サバ",
      "大根",
      "醤油",
      "みりん",
      "生姜"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "缶さばと大根の煮物"
  },
  {
    "id": "f44",
    "name": "豚ヒレのしょうが焼き",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "豚ヒレ",
      "玉ねぎ",
      "生姜",
      "醤油",
      "キャベツ"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "ヒレ肉の生姜焼き"
  },
  {
    "id": "f45",
    "name": "なすの味噌炒め",
    "genre": "和食",
    "dishRole": "主菜",
    "ingredients": [
      "なす",
      "豚肉",
      "味噌",
      "長ねぎ"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "なすを味噌でいためる"
  },
  {
    "id": "f46",
    "name": "ほうれん草のごま和え",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "ほうれん草",
      "ごま",
      "醤油"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "ゆでてごまをあえる"
  },
  {
    "id": "f47",
    "name": "小松菜のおひたし",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "小松菜",
      "かつお節",
      "醤油"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "さっとゆでてかつお節"
  },
  {
    "id": "f48",
    "name": "キャベツの浅漬け",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "キャベツ",
      "塩",
      "昆布",
      "唐辛子"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "塩でもむ浅漬け"
  },
  {
    "id": "f49",
    "name": "きゅうりの酢の物",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "きゅうり",
      "わかめ",
      "酢",
      "砂糖"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "酢でしめたきゅうり"
  },
  {
    "id": "f50",
    "name": "大根ツナサラダ",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "大根",
      "ツナ",
      "マヨネーズ",
      "きゅうり"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "大根とツナ"
  },
  {
    "id": "f51",
    "name": "切り干し大根の煮物",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "切り干し大根",
      "にんじん",
      "油揚げ",
      "醤油",
      "だし"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "戻して煮る"
  },
  {
    "id": "f52",
    "name": "ひじきの煮物",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "ひじき",
      "にんじん",
      "油揚げ",
      "醤油",
      "だし"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "ひじきと油揚げ"
  },
  {
    "id": "f53",
    "name": "かぼちゃの煮物",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "かぼちゃ",
      "醤油",
      "砂糖",
      "だし"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "ほくほくかぼちゃ"
  },
  {
    "id": "f54",
    "name": "じゃがいもの煮ころがし",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "じゃがいも",
      "醤油",
      "みりん",
      "だし"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "甘辛のじゃがいも"
  },
  {
    "id": "f55",
    "name": "ブロッコリーのおひたし",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "ブロッコリー",
      "かつお節",
      "醤油"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "ゆでブロッコリー"
  },
  {
    "id": "f56",
    "name": "もやしのごま和え",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "もやし",
      "ごま",
      "塩",
      "醤油"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "ゆでてもやしを和える"
  },
  {
    "id": "f57",
    "name": "わかめときゅうりの酢の物",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "わかめ",
      "きゅうり",
      "酢",
      "醤油"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "酢の物"
  },
  {
    "id": "f58",
    "name": "冷奴",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "豆腐",
      "長ねぎ",
      "生姜",
      "醤油"
    ],
    "cookingTime": 5,
    "difficulty": "簡単",
    "description": "冷たい豆腐"
  },
  {
    "id": "f59",
    "name": "なすの煮浸し",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "なす",
      "だし",
      "醤油",
      "みりん",
      "生姜"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "だしに浸すなす"
  },
  {
    "id": "f60",
    "name": "ごぼうサラダ",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "ごぼう",
      "マヨネーズ",
      "にんじん",
      "酢"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "ささがきごぼう"
  },
  {
    "id": "f61",
    "name": "小松菜と油揚げ",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "小松菜",
      "油揚げ",
      "だし",
      "醤油"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "さっと煮た小松菜"
  },
  {
    "id": "f62",
    "name": "大根のふろふき",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "大根",
      "だし",
      "味噌",
      "柚子"
    ],
    "cookingTime": 30,
    "difficulty": "普通",
    "description": "やわらかく煮た大根"
  },
  {
    "id": "f63",
    "name": "トマトおかか",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "トマト",
      "かつお節",
      "醤油"
    ],
    "cookingTime": 5,
    "difficulty": "簡単",
    "description": "かつお節をのせたトマト"
  },
  {
    "id": "f64",
    "name": "具だくさん味噌汁",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "味噌",
      "豆腐",
      "大根",
      "にんじん",
      "わかめ",
      "だし"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "野菜入り味噌汁"
  },
  {
    "id": "f65",
    "name": "わかめスープ",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "わかめ",
      "長ねぎ",
      "だし",
      "醤油"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "あっさりスープ"
  },
  {
    "id": "f66",
    "name": "白菜の浅漬け",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "白菜",
      "塩",
      "昆布",
      "唐辛子"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "塩漬け白菜"
  },
  {
    "id": "f67",
    "name": "オクラのおひたし",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "オクラ",
      "かつお節",
      "醤油"
    ],
    "cookingTime": 5,
    "difficulty": "簡単",
    "description": "ゆでオクラ"
  },
  {
    "id": "f68",
    "name": "いんげんのごま和え",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "いんげん",
      "ごま",
      "醤油"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "いんげんをゆでる"
  },
  {
    "id": "f69",
    "name": "もやしとニラの和え物",
    "genre": "和食",
    "dishRole": "副菜",
    "ingredients": [
      "もやし",
      "にら",
      "醤油",
      "ごま"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "さっと火を通して和える"
  },
  {
    "id": "f70",
    "name": "チキンピラフ",
    "genre": "洋食",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "鶏もも肉",
      "にんじん",
      "玉ねぎ",
      "コンソメ"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "鶏肉入りピラフ"
  },
  {
    "id": "f71",
    "name": "エビピラフ",
    "genre": "洋食",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "エビ",
      "ピーマン",
      "玉ねぎ",
      "コンソメ"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "エビのピラフ"
  },
  {
    "id": "f72",
    "name": "ハヤシライス",
    "genre": "洋食",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "牛肉",
      "玉ねぎ",
      "マッシュルーム",
      "デミグラス"
    ],
    "cookingTime": 30,
    "difficulty": "普通",
    "description": "牛肉のハヤシ"
  },
  {
    "id": "f73",
    "name": "醤油バターパスタ",
    "genre": "和食",
    "dishRole": "主食",
    "ingredients": [
      "スパゲッティ",
      "きのこ",
      "醤油",
      "バター",
      "長ねぎ"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "醤油バターのパスタ"
  },
  {
    "id": "f74",
    "name": "きのこパスタ",
    "genre": "イタリアン",
    "dishRole": "主食",
    "ingredients": [
      "スパゲッティ",
      "きのこ",
      "にんにく",
      "オリーブオイル",
      "パセリ"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "きのこのパスタ"
  },
  {
    "id": "f75",
    "name": "トマトパスタ",
    "genre": "イタリアン",
    "dishRole": "主食",
    "ingredients": [
      "スパゲッティ",
      "トマト",
      "にんにく",
      "バジル",
      "オリーブオイル"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "トマトのパスタ"
  },
  {
    "id": "f76",
    "name": "しらすパスタ",
    "genre": "イタリアン",
    "dishRole": "主食",
    "ingredients": [
      "スパゲッティ",
      "しらす",
      "大葉",
      "にんにく",
      "オリーブオイル"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "しらすをのせるパスタ"
  },
  {
    "id": "f77",
    "name": "明太子パスタ",
    "genre": "イタリアン",
    "dishRole": "主食",
    "ingredients": [
      "スパゲッティ",
      "明太子",
      "バター",
      "のり"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "明太子のパスタ"
  },
  {
    "id": "f78",
    "name": "ボンゴレ",
    "genre": "イタリアン",
    "dishRole": "主食",
    "ingredients": [
      "スパゲッティ",
      "あさり",
      "にんにく",
      "オリーブオイル",
      "パセリ"
    ],
    "cookingTime": 20,
    "difficulty": "普通",
    "description": "あさりのパスタ"
  },
  {
    "id": "f79",
    "name": "ポークソテー",
    "genre": "洋食",
    "dishRole": "主菜",
    "ingredients": [
      "豚肉",
      "塩",
      "こしょう",
      "じゃがいも",
      "ブロッコリー"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "塩こしょうのポーク"
  },
  {
    "id": "f80",
    "name": "チキンソテー",
    "genre": "洋食",
    "dishRole": "主菜",
    "ingredients": [
      "鶏もも肉",
      "塩",
      "こしょう",
      "レモン",
      "じゃがいも"
    ],
    "cookingTime": 25,
    "difficulty": "簡単",
    "description": "レモンを添えた鶏肉"
  },
  {
    "id": "f81",
    "name": "白身魚のムニエル",
    "genre": "洋食",
    "dishRole": "主菜",
    "ingredients": [
      "白身魚",
      "小麦粉",
      "バター",
      "レモン"
    ],
    "cookingTime": 20,
    "difficulty": "普通",
    "description": "バターで焼く白身"
  },
  {
    "id": "f82",
    "name": "クリームシチュー",
    "genre": "洋食",
    "dishRole": "主菜",
    "ingredients": [
      "鶏もも肉",
      "じゃがいも",
      "にんじん",
      "玉ねぎ",
      "牛乳"
    ],
    "cookingTime": 40,
    "difficulty": "普通",
    "description": "白いシチュー"
  },
  {
    "id": "f83",
    "name": "オムレツ",
    "genre": "洋食",
    "dishRole": "主菜",
    "ingredients": [
      "卵",
      "牛乳",
      "バター",
      "パセリ"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "ふわっとした卵"
  },
  {
    "id": "f84",
    "name": "サーモンの塩レモン",
    "genre": "洋食",
    "dishRole": "主菜",
    "ingredients": [
      "サーモン",
      "塩",
      "レモン",
      "ブロッコリー"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "塩とレモンの鮭"
  },
  {
    "id": "f85",
    "name": "豚ヒレカツ",
    "genre": "洋食",
    "dishRole": "主菜",
    "ingredients": [
      "豚ヒレ",
      "小麦粉",
      "卵",
      "パン粉",
      "キャベツ"
    ],
    "cookingTime": 30,
    "difficulty": "普通",
    "description": "ヒレ肉のカツ"
  },
  {
    "id": "f86",
    "name": "チキンカツ",
    "genre": "洋食",
    "dishRole": "主菜",
    "ingredients": [
      "鶏むね肉",
      "小麦粉",
      "卵",
      "パン粉",
      "キャベツ"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "むね肉のカツ"
  },
  {
    "id": "f87",
    "name": "エビフライ",
    "genre": "洋食",
    "dishRole": "主菜",
    "ingredients": [
      "エビ",
      "小麦粉",
      "卵",
      "パン粉",
      "キャベツ"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "海老のフライ"
  },
  {
    "id": "f88",
    "name": "ツナ缶のトマト煮",
    "genre": "洋食",
    "dishRole": "主菜",
    "ingredients": [
      "ツナ",
      "トマト",
      "玉ねぎ",
      "にんにく",
      "パセリ"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "ツナとトマトの煮込み"
  },
  {
    "id": "f89",
    "name": "コールスロー",
    "genre": "洋食",
    "dishRole": "副菜",
    "ingredients": [
      "キャベツ",
      "にんじん",
      "マヨネーズ",
      "酢"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "キャベツのサラダ"
  },
  {
    "id": "f90",
    "name": "ポテトサラダ",
    "genre": "洋食",
    "dishRole": "副菜",
    "ingredients": [
      "じゃがいも",
      "きゅうり",
      "にんじん",
      "マヨネーズ"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "定番のポテサラ"
  },
  {
    "id": "f91",
    "name": "グリーンサラダ",
    "genre": "洋食",
    "dishRole": "副菜",
    "ingredients": [
      "レタス",
      "トマト",
      "きゅうり",
      "オリーブオイル"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "生野菜のサラダ"
  },
  {
    "id": "f92",
    "name": "コンソメスープ",
    "genre": "洋食",
    "dishRole": "副菜",
    "ingredients": [
      "コンソメ",
      "キャベツ",
      "にんじん",
      "玉ねぎ"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "野菜のコンソメ"
  },
  {
    "id": "f93",
    "name": "パンプキンスープ",
    "genre": "洋食",
    "dishRole": "副菜",
    "ingredients": [
      "かぼちゃ",
      "玉ねぎ",
      "牛乳",
      "コンソメ"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "かぼちゃのスープ"
  },
  {
    "id": "f94",
    "name": "温野菜",
    "genre": "洋食",
    "dishRole": "副菜",
    "ingredients": [
      "ブロッコリー",
      "にんじん",
      "じゃがいも",
      "塩"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "塩ゆでの野菜"
  },
  {
    "id": "f95",
    "name": "マッシュポテト",
    "genre": "洋食",
    "dishRole": "副菜",
    "ingredients": [
      "じゃがいも",
      "牛乳",
      "バター",
      "塩"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "つぶしたじゃがいも"
  },
  {
    "id": "f96",
    "name": "アスパラの塩ゆで",
    "genre": "洋食",
    "dishRole": "副菜",
    "ingredients": [
      "アスパラ",
      "塩",
      "レモン"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "塩ゆでアスパラ"
  },
  {
    "id": "f97",
    "name": "きゅうりとトマト",
    "genre": "洋食",
    "dishRole": "副菜",
    "ingredients": [
      "きゅうり",
      "トマト",
      "塩",
      "オリーブオイル"
    ],
    "cookingTime": 5,
    "difficulty": "簡単",
    "description": "切るだけのサラダ"
  },
  {
    "id": "f98",
    "name": "中華粥",
    "genre": "中華",
    "dishRole": "主食",
    "ingredients": [
      "米",
      "卵",
      "長ねぎ",
      "生姜"
    ],
    "cookingTime": 30,
    "difficulty": "簡単",
    "description": "卵入りの粥"
  },
  {
    "id": "f99",
    "name": "五目チャーハン",
    "genre": "中華",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "卵",
      "ハム",
      "長ねぎ",
      "にんじん"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "具だくさん炒飯"
  },
  {
    "id": "f100",
    "name": "えびチャーハン",
    "genre": "中華",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "エビ",
      "卵",
      "長ねぎ",
      "にんにく"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "エビの炒飯"
  },
  {
    "id": "f101",
    "name": "あんかけ焼きそば",
    "genre": "中華",
    "dishRole": "主食",
    "ingredients": [
      "中華麺",
      "豚肉",
      "キャベツ",
      "にんじん",
      "片栗粉"
    ],
    "cookingTime": 20,
    "difficulty": "普通",
    "description": "とろみあんの麺"
  },
  {
    "id": "f102",
    "name": "坦々麺",
    "genre": "中華",
    "dishRole": "主食",
    "ingredients": [
      "中華麺",
      "豚ひき肉",
      "長ねぎ",
      "味噌",
      "豆板醤"
    ],
    "cookingTime": 20,
    "difficulty": "普通",
    "description": "ごま味噌の麺"
  },
  {
    "id": "f103",
    "name": "春雨スープ",
    "genre": "中華",
    "dishRole": "副菜",
    "ingredients": [
      "春雨",
      "卵",
      "長ねぎ",
      "しいたけ",
      "醤油"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "春雨のスープ"
  },
  {
    "id": "f104",
    "name": "レバニラ",
    "genre": "中華",
    "dishRole": "主菜",
    "ingredients": [
      "豚レバー",
      "にら",
      "もやし",
      "醤油",
      "にんにく"
    ],
    "cookingTime": 15,
    "difficulty": "普通",
    "description": "にらとレバー"
  },
  {
    "id": "f105",
    "name": "木須肉",
    "genre": "中華",
    "dishRole": "主菜",
    "ingredients": [
      "豚肉",
      "卵",
      "きくらげ",
      "長ねぎ",
      "醤油"
    ],
    "cookingTime": 20,
    "difficulty": "普通",
    "description": "卵と豚肉の炒め"
  },
  {
    "id": "f106",
    "name": "エビの醤油炒め",
    "genre": "中華",
    "dishRole": "主菜",
    "ingredients": [
      "エビ",
      "長ねぎ",
      "醤油",
      "にんにく",
      "生姜"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "醤油味のエビ"
  },
  {
    "id": "f107",
    "name": "カシューナッツチキン",
    "genre": "中華",
    "dishRole": "主菜",
    "ingredients": [
      "鶏もも肉",
      "ピーマン",
      "カシューナッツ",
      "醤油"
    ],
    "cookingTime": 20,
    "difficulty": "普通",
    "description": "ナッツ入り鶏肉"
  },
  {
    "id": "f108",
    "name": "トマトと卵の炒め",
    "genre": "中華",
    "dishRole": "主菜",
    "ingredients": [
      "トマト",
      "卵",
      "長ねぎ",
      "醤油"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "卵とトマト"
  },
  {
    "id": "f109",
    "name": "棒棒鶏",
    "genre": "中華",
    "dishRole": "主菜",
    "ingredients": [
      "鶏むね肉",
      "きゅうり",
      "長ねぎ",
      "醤油",
      "ごま"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "蒸し鶏とごまだれ"
  },
  {
    "id": "f110",
    "name": "水餃子",
    "genre": "中華",
    "dishRole": "副菜",
    "ingredients": [
      "餃子",
      "長ねぎ",
      "白菜",
      "醤油"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "ゆで餃子"
  },
  {
    "id": "f111",
    "name": "もやしのにんにく炒め",
    "genre": "中華",
    "dishRole": "副菜",
    "ingredients": [
      "もやし",
      "にら",
      "醤油",
      "にんにく"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "にんにくもやし"
  },
  {
    "id": "f112",
    "name": "チンゲン菜のさっと煮",
    "genre": "中華",
    "dishRole": "副菜",
    "ingredients": [
      "チンゲン菜",
      "にんにく",
      "醤油",
      "鶏ガラスープ"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "茎野菜をさっと火を通す"
  },
  {
    "id": "f113",
    "name": "ビビンバ",
    "genre": "韓国料理",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "ほうれん草",
      "にんじん",
      "牛肉",
      "コチュジャン",
      "卵"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "野菜と肉の混ぜご飯"
  },
  {
    "id": "f114",
    "name": "キムチチャーハン",
    "genre": "韓国料理",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "キムチ",
      "豚肉",
      "長ねぎ",
      "卵"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "キムチの炒飯"
  },
  {
    "id": "f115",
    "name": "冷麺",
    "genre": "韓国料理",
    "dishRole": "主食",
    "ingredients": [
      "冷麺",
      "牛肉",
      "きゅうり",
      "卵"
    ],
    "cookingTime": 20,
    "difficulty": "普通",
    "description": "冷たいスープ麺"
  },
  {
    "id": "f116",
    "name": "チャプチェ",
    "genre": "韓国料理",
    "dishRole": "主食",
    "ingredients": [
      "春雨",
      "牛肉",
      "にんじん",
      "ほうれん草",
      "醤油"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "春雨の炒め"
  },
  {
    "id": "f117",
    "name": "クッパ",
    "genre": "韓国料理",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "牛肉",
      "大根",
      "長ねぎ",
      "卵"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "牛肉スープご飯"
  },
  {
    "id": "f118",
    "name": "豚キムチ炒め",
    "genre": "韓国料理",
    "dishRole": "主菜",
    "ingredients": [
      "豚肉",
      "キムチ",
      "長ねぎ",
      "豆腐"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "キムチと豚肉"
  },
  {
    "id": "f119",
    "name": "サムギョプサル",
    "genre": "韓国料理",
    "dishRole": "主菜",
    "ingredients": [
      "豚バラ肉",
      "レタス",
      "にんにく",
      "味噌",
      "長ねぎ"
    ],
    "cookingTime": 20,
    "difficulty": "簡単",
    "description": "焼き肉と野菜"
  },
  {
    "id": "f120",
    "name": "プルコギ",
    "genre": "韓国料理",
    "dishRole": "主菜",
    "ingredients": [
      "牛肉",
      "玉ねぎ",
      "醤油",
      "砂糖",
      "長ねぎ"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "甘辛の焼き肉"
  },
  {
    "id": "f121",
    "name": "豆腐チゲ",
    "genre": "韓国料理",
    "dishRole": "主菜",
    "ingredients": [
      "豆腐",
      "キムチ",
      "豚肉",
      "長ねぎ",
      "卵"
    ],
    "cookingTime": 25,
    "difficulty": "簡単",
    "description": "キムチの鍋"
  },
  {
    "id": "f122",
    "name": "牛肉わかめスープ",
    "genre": "韓国料理",
    "dishRole": "副菜",
    "ingredients": [
      "わかめ",
      "牛肉",
      "醤油",
      "ごま",
      "にんにく"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "牛肉入りわかめ"
  },
  {
    "id": "f123",
    "name": "白菜キムチ",
    "genre": "韓国料理",
    "dishRole": "副菜",
    "ingredients": [
      "白菜",
      "塩",
      "唐辛子",
      "にんにく",
      "生姜"
    ],
    "cookingTime": 40,
    "difficulty": "やや手間",
    "description": "白菜の漬物"
  },
  {
    "id": "f124",
    "name": "ほうれん草ナムル",
    "genre": "韓国料理",
    "dishRole": "副菜",
    "ingredients": [
      "ほうれん草",
      "ごま油",
      "塩",
      "にんにく"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "ゆでて和える"
  },
  {
    "id": "f125",
    "name": "きゅうりキムチ",
    "genre": "韓国料理",
    "dishRole": "副菜",
    "ingredients": [
      "きゅうり",
      "唐辛子",
      "にんにく",
      "塩"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "きゅうりの浅漬け"
  },
  {
    "id": "f126",
    "name": "カオマンガイ",
    "genre": "エスニック",
    "dishRole": "主食",
    "ingredients": [
      "ご飯",
      "鶏むね肉",
      "きゅうり",
      "長ねぎ",
      "生姜"
    ],
    "cookingTime": 30,
    "difficulty": "普通",
    "description": "ゆで鶏とご飯"
  },
  {
    "id": "f127",
    "name": "バジルチキン",
    "genre": "エスニック",
    "dishRole": "主菜",
    "ingredients": [
      "鶏もも肉",
      "バジル",
      "にんにく",
      "唐辛子"
    ],
    "cookingTime": 20,
    "difficulty": "普通",
    "description": "バジルを使った鶏肉"
  },
  {
    "id": "f128",
    "name": "トムカーガイ",
    "genre": "エスニック",
    "dishRole": "主菜",
    "ingredients": [
      "鶏もも肉",
      "ココナッツミルク",
      "きのこ",
      "ライム"
    ],
    "cookingTime": 25,
    "difficulty": "普通",
    "description": "ココナッツのスープ"
  },
  {
    "id": "f129",
    "name": "ヤムウンセン",
    "genre": "エスニック",
    "dishRole": "副菜",
    "ingredients": [
      "春雨",
      "エビ",
      "玉ねぎ",
      "ライム",
      "唐辛子"
    ],
    "cookingTime": 15,
    "difficulty": "普通",
    "description": "酸味の春雨"
  },
  {
    "id": "f130",
    "name": "タイ風きゅうり",
    "genre": "エスニック",
    "dishRole": "副菜",
    "ingredients": [
      "きゅうり",
      "トマト",
      "玉ねぎ",
      "ライム",
      "唐辛子"
    ],
    "cookingTime": 10,
    "difficulty": "簡単",
    "description": "酸味のサラダ"
  },
  {
    "id": "f131",
    "name": "春雨サラダ",
    "genre": "エスニック",
    "dishRole": "副菜",
    "ingredients": [
      "春雨",
      "きゅうり",
      "にんじん",
      "ライム",
      "ピーナッツ"
    ],
    "cookingTime": 15,
    "difficulty": "簡単",
    "description": "春雨の和え物"
  },
  {
    "id": "f132",
    "name": "レモングラススープ",
    "genre": "エスニック",
    "dishRole": "副菜",
    "ingredients": [
      "ココナッツミルク",
      "鶏ひき肉",
      "レモングラス",
      "ライム"
    ],
    "cookingTime": 20,
    "difficulty": "普通",
    "description": "香りのスープ"
  },
]
