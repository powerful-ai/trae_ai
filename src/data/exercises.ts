import type { VocabItem, GrammarItem, SpeakingItem, ListeningItem } from "@/types";

const vocabContent: Record<string, Array<Omit<VocabItem, "id" | "lessonId">>> = {
  "en-beginner-1": [
    { word: "hello", meaning: "你好", example: "Hello, how are you?", exampleTranslation: "你好，你好吗？" },
    { word: "good morning", meaning: "早上好", example: "Good morning, everyone.", exampleTranslation: "大家早上好。" },
  ],
  "en-beginner-2": [
    { word: "red", meaning: "红色", example: "The apple is red.", exampleTranslation: "苹果是红色的。" },
    { word: "book", meaning: "书", example: "I read a book every day.", exampleTranslation: "我每天读书。" },
  ],
  "en-beginner-3": [
    { word: "water", meaning: "水", example: "Can I have some water?", exampleTranslation: "我能喝点水吗？" },
    { word: "phone", meaning: "手机", example: "My phone is on the table.", exampleTranslation: "我的手机在桌上。" },
  ],
  "en-intermediate-1": [
    { word: "menu", meaning: "菜单", example: "Could I see the menu, please?", exampleTranslation: "能给我看一下菜单吗？" },
    { word: "recommend", meaning: "推荐", example: "What do you recommend?", exampleTranslation: "你有什么推荐？" },
  ],
  "en-intermediate-2": [
    { word: "ticket", meaning: "票", example: "I bought a train ticket.", exampleTranslation: "我买了一张火车票。" },
    { word: "reservation", meaning: "预订", example: "I have a hotel reservation.", exampleTranslation: "我预订了酒店。" },
  ],
  "en-intermediate-3": [
    { word: "deadline", meaning: "截止日期", example: "The deadline is next Friday.", exampleTranslation: "截止日期是下周五。" },
    { word: "schedule", meaning: "日程安排", example: "Let's schedule a meeting.", exampleTranslation: "我们来安排一次会议吧。" },
  ],
  "ja-beginner-1": [
    { word: "こんにちは", reading: "konnichiwa", meaning: "你好", example: "こんにちは、げんきですか。", exampleTranslation: "你好，你好吗？" },
    { word: "おはよう", reading: "ohayou", meaning: "早上好", example: "おはようございます。", exampleTranslation: "早上好。" },
  ],
  "ja-beginner-2": [
    { word: "なまえ", reading: "namae", meaning: "名字", example: "わたしのなまえはたなかです。", exampleTranslation: "我的名字是田中。" },
    { word: "くに", reading: "kuni", meaning: "国家", example: "わたしのくにはちゅうごくです。", exampleTranslation: "我的国家是中国。" },
  ],
  "ja-beginner-3": [
    { word: "いち", reading: "ichi", meaning: "一", example: "いち、に、さん。", exampleTranslation: "一、二、三。" },
    { word: "げつようび", reading: "getsuyoubi", meaning: "星期一", example: "きょうはげつようびです。", exampleTranslation: "今天是星期一。" },
  ],
  "ja-intermediate-1": [
    { word: "メニュー", reading: "menyuu", meaning: "菜单", example: "メニューをください。", exampleTranslation: "请给我菜单。" },
    { word: "おすすめ", reading: "osusume", meaning: "推荐", example: "おすすめはなんですか。", exampleTranslation: "推荐菜是什么？" },
  ],
  "ja-intermediate-2": [
    { word: "サイズ", reading: "saizu", meaning: "尺寸", example: "このサイズはありますか。", exampleTranslation: "有这个尺寸吗？" },
    { word: "ねだん", reading: "nedan", meaning: "价格", example: "ねだんはいくらですか。", exampleTranslation: "价格是多少？" },
  ],
  "ja-intermediate-3": [
    { word: "おねがい", reading: "onegai", meaning: "请求", example: "おねがいがあります。", exampleTranslation: "我有一个请求。" },
    { word: "しつもん", reading: "shitsumon", meaning: "问题", example: "しつもんがいいですか。", exampleTranslation: "可以提问吗？" },
  ],
  "ko-beginner-1": [
    { word: "안녕하세요", reading: "annyeonghaseyo", meaning: "你好", example: "안녕하세요, 만나서 반갑습니다.", exampleTranslation: "你好，很高兴见到你。" },
    { word: "감사합니다", reading: "gamsahamnida", meaning: "谢谢", example: "도와주셔서 감사합니다.", exampleTranslation: "谢谢你的帮助。" },
  ],
  "ko-beginner-2": [
    { word: "이름", reading: "ireum", meaning: "名字", example: "제 이름은 민수입니다.", exampleTranslation: "我的名字是敏洙。" },
    { word: "나라", reading: "nara", meaning: "国家", example: "저는 한국 사람입니다.", exampleTranslation: "我是韩国人。" },
  ],
  "ko-beginner-3": [
    { word: "하나", reading: "hana", meaning: "一", example: "하나, 둘, 셋.", exampleTranslation: "一、二、三。" },
    { word: "월요일", reading: "woryoil", meaning: "星期一", example: "오늘은 월요일입니다.", exampleTranslation: "今天是星期一。" },
  ],
  "ko-intermediate-1": [
    { word: "메뉴", reading: "menyu", meaning: "菜单", example: "메뉴 좀 주세요.", exampleTranslation: "请给我菜单。" },
    { word: "설탕", reading: "seoltang", meaning: "糖", example: "설탕은 빼 주세요.", exampleTranslation: "请不要加糖。" },
  ],
  "ko-intermediate-2": [
    { word: "길", reading: "gil", meaning: "路", example: "이 길로 가세요.", exampleTranslation: "请走这条路。" },
    { word: "역", reading: "yeok", meaning: "车站", example: "지하철역은 어디에 있나요?", exampleTranslation: "地铁站在哪里？" },
  ],
  "ko-intermediate-3": [
    { word: "약속", reading: "yaksok", meaning: "约定", example: "내일 약속이 있어요.", exampleTranslation: "明天有约。" },
    { word: "시간", reading: "sigan", meaning: "时间", example: "몇 시에 만날까요?", exampleTranslation: "几点见面呢？" },
  ],
};

const grammarContent: Record<string, Array<Omit<GrammarItem, "id" | "lessonId">>> = {
  "en-beginner-1": [{ question: "____ you. (请用正确形式填空)", options: ["Thank", "Thanks", "Thanking"], answer: "Thank", explanation: "'Thank you' 是固定表达。" }],
  "en-beginner-2": [{ question: "I have ____ apple.", options: ["a", "an", "the"], answer: "an", explanation: "apple 以元音音素开头，用 an。" }],
  "en-beginner-3": [{ question: "This is my ____.", options: ["book", "books", "a book"], answer: "book", explanation: "my 后直接跟名词单数即可。" }],
  "en-intermediate-1": [{ question: "Can I ____ a coffee?", options: ["have", "has", "having"], answer: "have", explanation: "情态动词 can 后用动词原形。" }],
  "en-intermediate-2": [{ question: "We ____ leave at 9 AM.", options: ["will", "are", "is"], answer: "will", explanation: "表示将来计划用 will + 动词原形。" }],
  "en-intermediate-3": [{ question: "I will send you an ____ later.", options: ["email", "emails", "emailing"], answer: "email", explanation: "an 后接可数名词单数。" }],
  "ja-beginner-1": [{ question: "____ は たなかです。", options: ["わたし", "わたしたち", "あなた"], answer: "わたし", explanation: "句意：我是田中。" }],
  "ja-beginner-2": [{ question: "わたし ____ がくせいです。", options: ["は", "の", "が"], answer: "は", explanation: "主题后接助词 は。" }],
  "ja-beginner-3": [{ question: "いま ____ です。", options: ["さんじ", "さん", "じ"], answer: "さんじ", explanation: "表示时间用数字 + じ。" }],
  "ja-intermediate-1": [{ question: "____ を ください。", options: ["これ", "この", "ここ"], answer: "これ", explanation: "'请给我这个' 用 これ を ください。" }],
  "ja-intermediate-2": [{ question: "もっと ちいさい ____ は ありますか。", options: ["の", "は", "が"], answer: "の", explanation: "の 代替前面提到的名词，避免重复。" }],
  "ja-intermediate-3": [{ question: "____ といっていただけますか。", options: ["もういちど", "もういちどを", "もういちどに"], answer: "もういちど", explanation: "'能再说一遍吗？' 用 もう一度言っていただけますか。" }],
  "ko-beginner-1": [{ question: "____ 가세요.", options: ["안녕", "안녕히", "안녕하"], answer: "안녕히", explanation: "'안녕히 가세요' 意为再见。" }],
  "ko-beginner-2": [{ question: "저는 학생____.", options: ["입니다", "이에요", "예요"], answer: "입니다", explanation: "학생 以辅音结尾，正式体用 입니다。" }],
  "ko-beginner-3": [{ question: "오늘은 ____입니다.", options: ["월요일", "월요", "월"], answer: "월요일", explanation: "星期用 요일 结尾。" }],
  "ko-intermediate-1": [{ question: "커피 한 잔 ____ 주세요.", options: ["주세요", "주시", "주십시오"], answer: "주세요", explanation: "'请给我一杯咖啡' 用 주세요。" }],
  "ko-intermediate-2": [{ question: "지하철역은 ____에 있나요?", options: ["어디", "언제", "무엇"], answer: "어디", explanation: "询问地点用 어디。" }],
  "ko-intermediate-3": [{ question: "____에 만날까요?", options: ["몇 시", "어디서", "무엇을"], answer: "몇 시", explanation: "询问时间用 몇 시。" }],
};

const speakingContent: Record<string, Array<Omit<SpeakingItem, "id" | "lessonId">>> = {
  "en-beginner-1": [{ sentence: "Hello, nice to meet you.", sentenceLocal: "你好，很高兴见到你。", hint: "注意语调自然" }],
  "en-beginner-2": [{ sentence: "I like the color blue.", sentenceLocal: "我喜欢蓝色。", hint: "'blue' 发长元音 /uː/" }],
  "en-beginner-3": [{ sentence: "This is my book.", sentenceLocal: "这是我的书。", hint: "'th' 咬舌音" }],
  "en-intermediate-1": [{ sentence: "Can I have a cup of coffee, please?", sentenceLocal: "能给我一杯咖啡吗？", hint: "注意连读 'cup of'" }],
  "en-intermediate-2": [{ sentence: "We will take the train to Paris.", sentenceLocal: "我们将乘火车去巴黎。", hint: "'will' 可弱读" }],
  "en-intermediate-3": [{ sentence: "Let's schedule a meeting for tomorrow.", sentenceLocal: "我们安排明天开会吧。", hint: "'schedule' 注意发音" }],
  "ja-beginner-1": [{ sentence: "こんにちは、はじめまして。", sentenceLocal: "你好，初次见面。", hint: "は 读作 wa" }],
  "ja-beginner-2": [{ sentence: "わたしのなまえはたなかです。", sentenceLocal: "我的名字是田中。", hint: "です 读 desu" }],
  "ja-beginner-3": [{ sentence: "いまさんじです。", sentenceLocal: "现在是三点。", hint: "じ 发短音" }],
  "ja-intermediate-1": [{ sentence: "おすすめをおしえてください。", sentenceLocal: "请告诉我推荐菜。", hint: "ください 尾音下降" }],
  "ja-intermediate-2": [{ sentence: "これはいくらですか。", sentenceLocal: "这个多少钱？", hint: "いくら 语调上扬" }],
  "ja-intermediate-3": [{ sentence: "もういちどおねがいします。", sentenceLocal: "请再说一遍。", hint: "お願い 注意长音" }],
  "ko-beginner-1": [{ sentence: "안녕하세요, 만나서 반갑습니다.", sentenceLocal: "你好，很高兴见到你。", hint: "안녕하세요 注意连音" }],
  "ko-beginner-2": [{ sentence: "저는 한국 사람입니다.", sentenceLocal: "我是韩国人。", hint: "입니다 读 imnida" }],
  "ko-beginner-3": [{ sentence: "오늘은 월요일입니다.", sentenceLocal: "今天是星期一。", hint: "월요일 注意收音" }],
  "ko-intermediate-1": [{ sentence: "아메리칸노 한 잔 주세요.", sentenceLocal: "请给我一杯美式咖啡。", hint: "한 잔 注意连音" }],
  "ko-intermediate-2": [{ sentence: "지하철역은 어디에 있나요?", sentenceLocal: "地铁站在哪里？", hint: "어디에 注意语调" }],
  "ko-intermediate-3": [{ sentence: "내일 몇 시에 만날까요?", sentenceLocal: "明天几点见面呢？", hint: "몇 시 注意收音" }],
};

const listeningContent: Record<string, Array<Omit<ListeningItem, "id" | "lessonId">>> = {
  "en-beginner-1": [{ sentence: "Good morning, how are you?", sentenceLocal: "早上好，你好吗？", speed: 1 }],
  "en-beginner-2": [{ sentence: "The sky is blue today.", sentenceLocal: "今天天空是蓝色的。", speed: 1 }],
  "en-beginner-3": [{ sentence: "I drink water every day.", sentenceLocal: "我每天喝水。", speed: 1 }],
  "en-intermediate-1": [{ sentence: "I would like a latte with no sugar.", sentenceLocal: "我想要一杯不加糖的拿铁。", speed: 0.9 }],
  "en-intermediate-2": [{ sentence: "The hotel is near the train station.", sentenceLocal: "酒店靠近火车站。", speed: 0.9 }],
  "en-intermediate-3": [{ sentence: "Please review the report before the meeting.", sentenceLocal: "请在会议前审阅报告。", speed: 0.85 }],
  "ja-beginner-1": [{ sentence: "おはようございます。", sentenceLocal: "早上好。", speed: 1 }],
  "ja-beginner-2": [{ sentence: "わたしはがくせいです。", sentenceLocal: "我是学生。", speed: 1 }],
  "ja-beginner-3": [{ sentence: "きょうはげつようびです。", sentenceLocal: "今天是星期一。", speed: 1 }],
  "ja-intermediate-1": [{ sentence: "おかんじょうをおねがいします。", sentenceLocal: "请结账。", speed: 0.9 }],
  "ja-intermediate-2": [{ sentence: "めんぜいでおねがいします。", sentenceLocal: "请免税办理。", speed: 0.9 }],
  "ja-intermediate-3": [{ sentence: "ちょっとてつだっていただけますか。", sentenceLocal: "能帮我一下吗？", speed: 0.85 }],
  "ko-beginner-1": [{ sentence: "감사합니다.", sentenceLocal: "谢谢。", speed: 1 }],
  "ko-beginner-2": [{ sentence: "제 이름은 민수입니다.", sentenceLocal: "我的名字是敏洙。", speed: 1 }],
  "ko-beginner-3": [{ sentence: "나는 한 개를 가지고 있습니다.", sentenceLocal: "我有一个。", speed: 1 }],
  "ko-intermediate-1": [{ sentence: "설탕은 빼 주세요.", sentenceLocal: "请不要加糖。", speed: 0.9 }],
  "ko-intermediate-2": [{ sentence: "여기에서 가까워요.", sentenceLocal: "离这里很近。", speed: 0.9 }],
  "ko-intermediate-3": [{ sentence: "장소는 카페로 할까요?", sentenceLocal: "地点定在咖啡厅好吗？", speed: 0.85 }],
};

function generateWithId<T extends object>(
  map: Record<string, T[]>,
  prefix: string
): Array<T & { id: string; lessonId: string }> {
  const result: Array<T & { id: string; lessonId: string }> = [];
  Object.entries(map).forEach(([lessonId, items]) => {
    items.forEach((item, index) => {
      result.push({
        ...item,
        id: `${prefix}-${lessonId}-${index + 1}`,
        lessonId,
      } as T & { id: string; lessonId: string });
    });
  });
  return result;
}

export const vocabItems: VocabItem[] = generateWithId(vocabContent, "vocab");
export const grammarItems: GrammarItem[] = generateWithId(grammarContent, "grammar");
export const speakingItems: SpeakingItem[] = generateWithId(speakingContent, "speaking");
export const listeningItems: ListeningItem[] = generateWithId(listeningContent, "listening");

export function getVocabByLesson(lessonId: string): VocabItem[] {
  return vocabItems.filter((i) => i.lessonId === lessonId);
}

export function getGrammarByLesson(lessonId: string): GrammarItem[] {
  return grammarItems.filter((i) => i.lessonId === lessonId);
}

export function getSpeakingByLesson(lessonId: string): SpeakingItem[] {
  return speakingItems.filter((i) => i.lessonId === lessonId);
}

export function getListeningByLesson(lessonId: string): ListeningItem[] {
  return listeningItems.filter((i) => i.lessonId === lessonId);
}
