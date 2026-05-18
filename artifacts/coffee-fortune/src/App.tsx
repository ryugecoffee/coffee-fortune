import { useState } from "react";
import "./index.css";

// ─── Types ────────────────────────────────────────────────────────────────────

type Lang = "ja" | "en" | "es";

type T3 = { ja: string; en: string; es: string };

type NormalFortune = {
  kind: "normal";
  image: string;
  rankColor: string;
  rankBg: string;
  rankAccent: string;
  rank: T3;
  rankReading: T3;
  cafeMenu: T3;
  message: T3;
  luckyOrigin: T3;
  luckyAction: T3;
  charName: T3;
  charComment: T3;
};

type EnmaFortune = {
  kind: "enma";
  image: string;
  rankColor: string;
  rankBg: string;
  rankAccent: string;
  confessionMenu: T3;
  enmaWord: T3;
  deepRoast: T3;
  letGo: T3;
  charName: T3;
  charComment: T3;
};

type TenjouFortune = {
  kind: "tenjou";
  rankColor: string;
  rankBg: string;
  rankAccent: string;
  message: T3;
  cafeMenu: T3;
  luckyOrigin: T3;
  blessWord: T3;
};

type Fortune = NormalFortune | EnmaFortune | TenjouFortune;

// ─── UI Strings ───────────────────────────────────────────────────────────────

const UI: Record<
  Lang,
  {
    appTitle: string;
    appSub: string;
    btnDraw: string;
    btnAgain: string;
    btnDrawing: string;
    todayFortune: string;
    cafeMenu: string;
    todayWord: string;
    luckyOrigin: string;
    luckyAction: string;
    confMenu: string;
    enmaWord: string;
    deepRoast: string;
    letGo: string;
    rareLabel: string;
    saveBtn: string;
    savingBtn: string;
    footer: string;
    tenkokuLabel: string;
    blessWord: string;
  }
> = {
  ja: {
    appTitle: "珈琲おみくじ",
    appSub: "一杯のコーヒーと、ちいさなおみくじで\n今日のあなたに、やさしいひとことを。",
    btnDraw: "おみくじを引く",
    btnAgain: "もう一度引く",
    btnDrawing: "占い中…",
    todayFortune: "本日の運勢",
    cafeMenu: "今日のカフェメニュー",
    todayWord: "今日の一言",
    luckyOrigin: "ラッキー産地",
    luckyAction: "ラッキー行動",
    confMenu: "今日の懺悔メニュー",
    enmaWord: "閻魔の一言",
    deepRoast: "本日の深煎り",
    letGo: "今日手放すこと",
    rareLabel: "レア出現 ✦ 本日は懺悔の日",
    saveBtn: "画像を保存",
    savingBtn: "保存中",
    footer: "Another Day, Another Coffee",
    tenkokuLabel: "超激レア ✦ 天上のお告げ",
    blessWord: "天からのことば",
  },
  en: {
    appTitle: "Coffee Omikuji",
    appSub: "A cup of coffee and a little fortune slip,\nbringing you a gentle message for today.",
    btnDraw: "Draw Fortune",
    btnAgain: "Draw Again",
    btnDrawing: "Reading…",
    todayFortune: "Today's Fortune",
    cafeMenu: "Today's Café",
    todayWord: "Today's Message",
    luckyOrigin: "Lucky Origin",
    luckyAction: "Lucky Action",
    confMenu: "Confession Café",
    enmaWord: "Enma's Words",
    deepRoast: "Today's Dark Roast",
    letGo: "Let Go Today",
    rareLabel: "Rare Pull ✦ Day of Reflection",
    saveBtn: "Save Image",
    savingBtn: "Saving…",
    footer: "Another Day, Another Coffee",
    tenkokuLabel: "Ultra Rare ✦ Heaven's Message",
    blessWord: "Heaven's Word",
  },
  es: {
    appTitle: "Café Omikuji",
    appSub: "Una taza de café y una pequeña fortuna,\nun mensaje amable para ti hoy.",
    btnDraw: "Sacar Fortuna",
    btnAgain: "Sacar de Nuevo",
    btnDrawing: "Leyendo…",
    todayFortune: "Fortuna de Hoy",
    cafeMenu: "Menú de Café",
    todayWord: "Mensaje de Hoy",
    luckyOrigin: "Origen de la Suerte",
    luckyAction: "Acción de Suerte",
    confMenu: "Café de Confesión",
    enmaWord: "Palabras del Enma",
    deepRoast: "Tostado Oscuro de Hoy",
    letGo: "Soltar Hoy",
    rareLabel: "¡Raro! ✦ Día de Reflexión",
    saveBtn: "Guardar Imagen",
    savingBtn: "Guardando…",
    footer: "Another Day, Another Coffee",
    tenkokuLabel: "Ultra Raro ✦ Mensaje del Cielo",
    blessWord: "Palabras del Cielo",
  },
};

// ─── Fortune Data ─────────────────────────────────────────────────────────────

const normalFortunes: NormalFortune[] = [
  {
    kind: "normal",
    image: "/characters/daikichi-usamiku.png",
    rankColor: "#C94B3A",
    rankBg: "linear-gradient(160deg,#FFF7F0,#FFF0E0)",
    rankAccent: "#D0BA5E",
    rank: { ja: "大吉", en: "Great Fortune", es: "Gran Fortuna" },
    rankReading: { ja: "だいきち", en: "Daikichi", es: "Daikichi" },
    cafeMenu: { ja: "シングルオリジン エスプレッソ", en: "Single Origin Espresso", es: "Espresso de Origen Único" },
    message: {
      ja: "すべての歯車が今日かみ合う。思いきって行動すれば大きなチャンスをつかめます！",
      en: "Everything clicks into place today. Take bold action and seize the big chance!",
      es: "Hoy todo encaja. ¡Actúa con valentía y aprovecha la gran oportunidad!",
    },
    luckyOrigin: { ja: "エチオピア", en: "Ethiopia", es: "Etiopía" },
    luckyAction: { ja: "新しいことを一つ始める", en: "Start something new", es: "Empezar algo nuevo" },
    charName: { ja: "うさみく", en: "Usamiku", es: "Usamiku" },
    charComment: { ja: "やったー！今日最高だよ！", en: "Yay! Today is the best!", es: "¡Genial! ¡Hoy es el mejor día!" },
  },
  {
    kind: "normal",
    image: "/characters/chukichi-usamiku.png",
    rankColor: "#B87A28",
    rankBg: "linear-gradient(160deg,#FFFDF5,#FFF8E0)",
    rankAccent: "#D0BA5E",
    rank: { ja: "中吉", en: "Good Fortune", es: "Buena Fortuna" },
    rankReading: { ja: "ちゅうきち", en: "Chukichi", es: "Chukichi" },
    cafeMenu: { ja: "カフェラテ", en: "Café Latte", es: "Café con Leche" },
    message: {
      ja: "穏やかで充実した一日に。大切な人と過ごす時間が運気を高めてくれます。",
      en: "A peaceful, fulfilling day. Time with loved ones lifts your luck.",
      es: "Un día tranquilo y pleno. El tiempo con seres queridos eleva tu suerte.",
    },
    luckyOrigin: { ja: "コロンビア", en: "Colombia", es: "Colombia" },
    luckyAction: { ja: "感謝の気持ちを一言伝える", en: "Express gratitude to someone", es: "Expresar gratitud a alguien" },
    charName: { ja: "うさみく", en: "Usamiku", es: "Usamiku" },
    charComment: { ja: "ほっと一息…今日もいい日だよ♪", en: "Warm and cozy… a good day ♪", es: "Cálido y acogedor… buen día ♪" },
  },
  {
    kind: "normal",
    image: "/characters/shokichi-ryuenma.png",
    rankColor: "#4A7A3A",
    rankBg: "linear-gradient(160deg,#F5FFF5,#EDFAED)",
    rankAccent: "#8BBE5C",
    rank: { ja: "小吉", en: "Small Fortune", es: "Pequeña Fortuna" },
    rankReading: { ja: "しょうきち", en: "Shokichi", es: "Shokichi" },
    cafeMenu: { ja: "フラットホワイト", en: "Flat White", es: "Flat White" },
    message: {
      ja: "小さな幸せが積み重なる一日。身近なところに喜びが隠れています。",
      en: "Small joys stack up today. Happiness is hidden close by.",
      es: "Las pequeñas alegrías se acumulan hoy. La felicidad está cerca.",
    },
    luckyOrigin: { ja: "ケニア", en: "Kenya", es: "Kenia" },
    luckyAction: { ja: "いつもと違う道を歩く", en: "Walk a different route", es: "Tomar un camino diferente" },
    charName: { ja: "りゅうえんま", en: "Ryuenma", es: "Ryuenma" },
    charComment: { ja: "見て見て！小さな幸せ発見！", en: "Look! Found a tiny happiness!", es: "¡Mira! ¡Encontré una pequeña felicidad!" },
  },
  {
    kind: "normal",
    image: "/characters/suekichi-ryuenma.png",
    rankColor: "#7A5A8A",
    rankBg: "linear-gradient(160deg,#FAF5FF,#F3EAFA)",
    rankAccent: "#C0A0E5",
    rank: { ja: "末吉", en: "Future Fortune", es: "Futura Fortuna" },
    rankReading: { ja: "すえきち", en: "Suekichi", es: "Suekichi" },
    cafeMenu: { ja: "アイスドリップコーヒー", en: "Iced Drip Coffee", es: "Café de Goteo Helado" },
    message: {
      ja: "今はまだ種まきの時期。今日の積み重ねが未来の幸運につながります。",
      en: "Seeds are still being planted. Today's effort leads to tomorrow's luck.",
      es: "Las semillas aún se están plantando. El esfuerzo de hoy conduce a la suerte de mañana.",
    },
    luckyOrigin: { ja: "グアテマラ", en: "Guatemala", es: "Guatemala" },
    luckyAction: { ja: "明日の準備を今日のうちに", en: "Prepare for tomorrow today", es: "Preparar mañana hoy" },
    charName: { ja: "りゅうえんま", en: "Ryuenma", es: "Ryuenma" },
    charComment: { ja: "じっくり育てよう、未来は明るいよ…", en: "Nurture slowly… the future is bright…", es: "Nutre despacio… el futuro es brillante…" },
  },
  {
    kind: "normal",
    image: "/characters/kujichi-usamiku.png",
    rankColor: "#8A6A2A",
    rankBg: "linear-gradient(160deg,#FFFAF0,#FFF3D8)",
    rankAccent: "#C9A03A",
    rank: { ja: "苦吉", en: "Bittersweet Fortune", es: "Fortuna Agridulce" },
    rankReading: { ja: "くきち", en: "Kujichi", es: "Kujichi" },
    cafeMenu: { ja: "深煎りブラックコーヒー", en: "Dark Roast Black Coffee", es: "Café Negro Tostado Oscuro" },
    message: {
      ja: "苦みの奥に広がる余韻のように、今日の苦労はきっと後で甘くなる。じっくり向き合おう。",
      en: "Like the lingering depth of a dark roast, today's hardships will sweeten later.",
      es: "Como la profundidad de un tostado oscuro, las dificultades de hoy se endulzarán después.",
    },
    luckyOrigin: { ja: "インドネシア", en: "Indonesia", es: "Indonesia" },
    luckyAction: { ja: "苦手なことに少しだけ向き合う", en: "Face one challenge, just a little", es: "Enfrentarse un poco a un desafío" },
    charName: { ja: "うさみく", en: "Usamiku", es: "Usamiku" },
    charComment: { ja: "苦みの先に豊かさがある。一緒に味わおう。", en: "Richness lies beyond bitterness. Let's savor it.", es: "La riqueza está más allá del amargor. Saboreémoslo." },
  },
];

const enmaFortune: EnmaFortune = {
  kind: "enma",
  image: "/characters/chibienma.png",
  rankColor: "#7A1A1A",
  rankBg: "linear-gradient(160deg,#FFF0F0,#FAE8E8)",
  rankAccent: "#C94B3A",
  confessionMenu: {
    ja: "閻魔ブレンド（最深煎り）",
    en: "Enma Blend (Darkest Roast)",
    es: "Mezcla Enma (Tostado más Oscuro)",
  },
  enmaWord: {
    ja: "言い訳をやめ、心を正せ。一杯の深煎りとともに、自分に正直になる日だ。",
    en: "Stop making excuses and correct your heart. Today is the day to be honest with yourself.",
    es: "Deja de poner excusas y corrige tu corazón. Hoy es el día de ser honesto contigo mismo.",
  },
  deepRoast: {
    ja: "マンデリン G1",
    en: "Mandheling G1",
    es: "Mandheling G1",
  },
  letGo: {
    ja: "後悔・執着・言い訳のどれか一つ",
    en: "Regret, attachment, or excuses — pick one",
    es: "Arrepentimiento, apego o excusas — elige uno",
  },
  charName: { ja: "ちびえんま", en: "Chibi Enma", es: "Chibi Enma" },
  charComment: {
    ja: "判決の前に一杯…今日は懺悔の日じゃ。",
    en: "One cup before judgment… today is a day of confession.",
    es: "Una taza antes del juicio… hoy es un día de confesión。",
  },
};

const tenjouFortune: TenjouFortune = {
  kind: "tenjou",
  rankColor: "#7B5000",
  rankBg: "linear-gradient(160deg,#FFFDE8 0%,#FFF8BE 50%,#FFE878 100%)",
  rankAccent: "#D4A800",
  message: {
    ja: "すべての星と地の恵みがあなたに集まる。三対の守り神が揃い踏みし、今日はあなたを祝福する最上の吉日。",
    en: "All stars and earthly blessings converge upon you. Three guardian pairs stand together — today is your supreme day of miracles.",
    es: "Todas las bendiciones del cielo y la tierra convergen en ti. Tres pares guardianes se unen — hoy es tu día supremo de milagros.",
  },
  cafeMenu: {
    ja: "天国ブレンド（黄金の一杯）",
    en: "Heaven Blend (The Golden Cup)",
    es: "Mezcla Celestial (La Taza Dorada)",
  },
  luckyOrigin: {
    ja: "パナマ ゲイシャ",
    en: "Panama Geisha",
    es: "Panamá Geisha",
  },
  blessWord: {
    ja: "今日という奇跡の日を、ありったけの喜びで生きよ。",
    en: "Live this miraculous day with every joy you possess.",
    es: "Vive este día milagroso con toda la alegría que posees.",
  },
};

// ─── Random Pools ─────────────────────────────────────────────────────────────

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const cafeMenuPool: T3[] = [
  { ja: "シングルオリジン エスプレッソ", en: "Single Origin Espresso", es: "Espresso de Origen Único" },
  { ja: "カフェラテ", en: "Café Latte", es: "Café con Leche" },
  { ja: "カプチーノ", en: "Cappuccino", es: "Capuchino" },
  { ja: "フラットホワイト", en: "Flat White", es: "Flat White" },
  { ja: "ドリップコーヒー", en: "Drip Coffee", es: "Café de Goteo" },
  { ja: "アイスコーヒー", en: "Iced Coffee", es: "Café Helado" },
];

const luckyOriginPool: T3[] = [
  { ja: "エチオピア", en: "Ethiopia", es: "Etiopía" },
  { ja: "コロンビア", en: "Colombia", es: "Colombia" },
  { ja: "ケニア", en: "Kenya", es: "Kenia" },
  { ja: "グアテマラ", en: "Guatemala", es: "Guatemala" },
  { ja: "インドネシア", en: "Indonesia", es: "Indonesia" },
  { ja: "ブラジル", en: "Brazil", es: "Brasil" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function pickFortune(): Fortune {
  const roll = Math.random();

  if (roll < 0.003) return tenjouFortune;
  if (roll < 0.033) return enmaFortune;

  const base = normalFortunes[Math.floor(Math.random() * normalFortunes.length)];

  return {
    ...base,
    cafeMenu: pickRandom(cafeMenuPool),
    luckyOrigin: pickRandom(luckyOriginPool),
  };
}

const poseVariants = [
  "rotate(-4deg) scale(1.00)",
  "rotate(-2deg) scale(1.02)",
  "rotate(0deg) scale(1.00)",
  "rotate(2deg) scale(1.03)",
  "rotate(4deg) scale(0.98)",
  "rotate(-3deg) scale(1.01) scaleX(-1)",
  "rotate(3deg) scale(1.02) scaleX(-1)",
];

function randomPose() {
  return poseVariants[Math.floor(Math.random() * poseVariants.length)];
}

function t(obj: T3, lang: Lang) {
  return obj[lang];
}

function getRankText(fortune: Fortune, lang: Lang) {
  if (fortune.kind === "normal") return t(fortune.rank, lang);
  if (fortune.kind === "enma") return lang === "ja" ? "閻魔吉" : "Enma Kichi";
  return lang === "ja" ? "天上吉" : "Tenjou Kichi";
}

function getRankReading(fortune: Fortune, lang: Lang) {
  if (fortune.kind === "normal") return t(fortune.rankReading, lang);
  if (fortune.kind === "enma") return lang === "ja" ? "えんまきち" : "Enma Kichi";
  return lang === "ja" ? "てんじょうきち" : "Tenjou Kichi";
}

function getCharacterImage(fortune: Fortune) {
  if (fortune.kind === "tenjou") return "/characters/tenjou-group.png";
  return fortune.image;
}

function getCharacterName(fortune: Fortune, lang: Lang) {
  if (fortune.kind === "normal") return t(fortune.charName, lang);
  if (fortune.kind === "enma") return t(fortune.charName, lang);
  return lang === "ja" ? "天上の守り神" : "Heavenly Guardians";
}

function getCharacterComment(fortune: Fortune, lang: Lang) {
  if (fortune.kind === "normal") return t(fortune.charComment, lang);
  if (fortune.kind === "enma") return t(fortune.charComment, lang);
  return lang === "ja" ? "今日は祝福の日。光の方へ進もう。" : "Today is blessed. Step toward the light.";
}

function getMainMessage(fortune: Fortune, lang: Lang) {
  if (fortune.kind === "normal") return t(fortune.message, lang);
  if (fortune.kind === "enma") return t(fortune.enmaWord, lang);
  return t(fortune.message, lang);
}

function getExportRows(fortune: Fortune, lang: Lang) {
  const ui = UI[lang];

  if (fortune.kind === "normal") {
    return [
      { label: `☕ ${ui.cafeMenu}`, value: t(fortune.cafeMenu, lang) },
      { label: `🌍 ${ui.luckyOrigin}`, value: t(fortune.luckyOrigin, lang) },
      { label: `✨ ${ui.luckyAction}`, value: t(fortune.luckyAction, lang) },
    ];
  }

  if (fortune.kind === "enma") {
    return [
      { label: `☕ ${ui.confMenu}`, value: t(fortune.confessionMenu, lang) },
      { label: `🔥 ${ui.deepRoast}`, value: t(fortune.deepRoast, lang) },
      { label: `🍃 ${ui.letGo}`, value: t(fortune.letGo, lang) },
    ];
  }

  return [
    { label: `☕ ${ui.cafeMenu}`, value: t(fortune.cafeMenu, lang) },
    { label: `🌍 ${ui.luckyOrigin}`, value: t(fortune.luckyOrigin, lang) },
    { label: `✨ ${ui.blessWord}`, value: t(fortune.blessWord, lang) },
  ];
}

// ─── Canvas Export Helpers ────────────────────────────────────────────────────

function loadImageForCanvas(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`画像を読み込めませんでした: ${src}`));
    img.src = src;
  });
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.min(radius, width / 2, height / 2);

  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawRoundedBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  fill: string,
  stroke?: string,
  strokeWidth = 1
) {
  ctx.save();
  roundRect(ctx, x, y, width, height, radius);
  ctx.fillStyle = fill;
  ctx.fill();

  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = strokeWidth;
    ctx.stroke();
  }

  ctx.restore();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 10
) {
  const chars = text.split("");
  const lines: string[] = [];
  let line = "";

  for (const char of chars) {
    const testLine = line + char;
    const width = ctx.measureText(testLine).width;

    if (width > maxWidth && line.length > 0) {
      lines.push(line);
      line = char;

      if (lines.length >= maxLines) break;
    } else {
      line = testLine;
    }
  }

  if (line && lines.length < maxLines) {
    lines.push(line);
  }

  return lines;
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 10
) {
  const lines = wrapTextLines(ctx, text, maxWidth, maxLines);

  lines.forEach((line, index) => {
    ctx.fillText(line, x, y + index * lineHeight);
  });

  return lines.length;
}

function drawExportInfoRow(
  ctx: CanvasRenderingContext2D,
  options: {
    x: number;
    y: number;
    width: number;
    height: number;
    label: string;
    value: string;
    accent: string;
  }
) {
  const { x, y, width, height, label, value, accent } = options;

  drawRoundedBox(
    ctx,
    x,
    y,
    width,
    height,
    26,
    "rgba(255,255,255,0.68)",
    "rgba(210,192,154,0.55)",
    2
  );

  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  ctx.fillStyle = accent;
  ctx.font =
    "700 18px -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif";
  ctx.fillText(label, x + 18, y + 14);

  ctx.fillStyle = "#4a3828";
  ctx.font =
    "800 20px -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif";

  const lines = wrapTextLines(ctx, value, width - 36, 2);
  lines.forEach((line, index) => {
    ctx.fillText(line, x + 18, y + 40 + index * 24);
  });
}

function getExportTheme(fortune: Fortune) {
  if (fortune.kind === "enma") {
    return {
      pageStart: "#f7efe8",
      pageEnd: "#efe3da",
      cardFill: "#f8f1eb",
      cardBorder: "#e4c2b6",
      messageFill: "rgba(255,255,255,0.72)",
    };
  }

  if (fortune.kind === "tenjou") {
    return {
      pageStart: "#f8f3d9",
      pageEnd: "#efe2a9",
      cardFill: "#faf4de",
      cardBorder: "#e4cf7b",
      messageFill: "rgba(255,255,255,0.72)",
    };
  }

  return {
    pageStart: "#f6efe1",
    pageEnd: "#ede3cf",
    cardFill: "#f5eedf",
    cardBorder: "#ead6a3",
    messageFill: "rgba(255,255,255,0.72)",
  };
}

async function saveCoffeeOmikujiCanvas(fortune: Fortune, lang: Lang) {
  const canvasWidth = 1080;
  const canvasHeight = 1700;

  const canvas = document.createElement("canvas");
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;

  const ctx = canvas.getContext("2d");

  if (!ctx) {
    alert("画像保存に失敗しました。");
    return;
  }

  const ui = UI[lang];
  const rankText = getRankText(fortune, lang);
  const rankReading = getRankReading(fortune, lang);
  const characterImage = getCharacterImage(fortune);
  const characterName = getCharacterName(fortune, lang);
  const characterComment = getCharacterComment(fortune, lang);
  const mainMessage = getMainMessage(fortune, lang);
  const rows = getExportRows(fortune, lang);
  const theme = getExportTheme(fortune);

  const accent = fortune.rankColor;

  const bg = ctx.createLinearGradient(0, 0, 0, canvasHeight);
  bg.addColorStop(0, theme.pageStart);
  bg.addColorStop(1, theme.pageEnd);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  const cardX = 290;
  const cardY = 120;
  const cardW = 500;
  const cardH = 1400;

  ctx.save();
  ctx.shadowColor = "rgba(90, 70, 40, 0.12)";
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 10;
  drawRoundedBox(ctx, cardX, cardY, cardW, cardH, 34, theme.cardFill, theme.cardBorder, 3);
  ctx.restore();

  // top label
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillStyle = "#b9b0a3";
  ctx.font =
    "700 16px -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif";
  ctx.fillText("☕  COFFEE OMIKUJI", canvasWidth / 2, cardY + 26);

  ctx.fillStyle = "#c9c0b4";
  ctx.font =
    "700 17px -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif";
  ctx.fillText(ui.todayFortune, canvasWidth / 2, cardY + 86);

  ctx.fillStyle = accent;
  ctx.font =
    "900 74px 'Hiragino Mincho ProN', 'Yu Mincho', 'Noto Serif JP', serif";
  ctx.fillText(rankText, canvasWidth / 2, cardY + 118);

  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.62;
  ctx.font =
    "700 22px -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif";
  ctx.fillText(rankReading, canvasWidth / 2, cardY + 208);
  ctx.globalAlpha = 1;

  let rarePillBottom = cardY + 214;

  if (fortune.kind === "enma") {
    drawRoundedBox(ctx, canvasWidth / 2 - 145, cardY + 250, 290, 34, 17, "#f1d9d0", "#e1b3a8", 2);
    ctx.fillStyle = accent;
    ctx.font =
      "800 16px -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif";
    ctx.fillText(ui.rareLabel, canvasWidth / 2, cardY + 258);
    rarePillBottom = cardY + 284;
  } else if (fortune.kind === "tenjou") {
    drawRoundedBox(ctx, canvasWidth / 2 - 165, cardY + 250, 330, 34, 17, "#f7edb2", "#dbc566", 2);
    ctx.fillStyle = accent;
    ctx.font =
      "800 16px -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif";
    ctx.fillText(ui.tenkokuLabel, canvasWidth / 2, cardY + 258);
    rarePillBottom = cardY + 284;
  }

  // character image
  const charY = rarePillBottom + 30;

  try {
    const img = await loadImageForCanvas(characterImage);

    const maxW = fortune.kind === "tenjou" ? 300 : 210;
    const maxH = fortune.kind === "tenjou" ? 220 : 210;
    const ratio = Math.min(maxW / img.width, maxH / img.height);
    const drawW = img.width * ratio;
    const drawH = img.height * ratio;
    const drawX = (canvasWidth - drawW) / 2;

    ctx.save();
    ctx.shadowColor =
      fortune.kind === "tenjou"
        ? "rgba(212,168,0,0.28)"
        : "rgba(90,70,40,0.15)";
    ctx.shadowBlur = fortune.kind === "tenjou" ? 20 : 14;
    ctx.shadowOffsetY = 8;
    ctx.drawImage(img, drawX, charY, drawW, drawH);
    ctx.restore();

    const commentY = charY + drawH + 18;

    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.82;
    ctx.font =
      "700 17px -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif";
    ctx.textAlign = "center";
    drawWrappedText(ctx, `「${characterComment}」`, canvasWidth / 2, commentY, 360, 24, 2);

    ctx.globalAlpha = 1;
    ctx.fillStyle = "#a89d8d";
    ctx.font =
      "700 15px -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif";
    ctx.fillText(characterName, canvasWidth / 2, commentY + 42);
  } catch (error) {
    console.error(error);

    drawRoundedBox(ctx, canvasWidth / 2 - 95, charY + 10, 190, 180, 26, "rgba(230,220,205,0.8)", "#d9ccb9", 2);

    ctx.fillStyle = "#6a4a2a";
    ctx.font =
      "700 22px -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif";
    ctx.fillText("Character", canvasWidth / 2, charY + 82);

    ctx.fillStyle = accent;
    ctx.font =
      "700 17px -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif";
    ctx.fillText(`「${characterComment}」`, canvasWidth / 2, charY + 218);

    ctx.fillStyle = "#a89d8d";
    ctx.font =
      "700 15px -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif";
    ctx.fillText(characterName, canvasWidth / 2, charY + 246);
  }

  const messageBoxY = cardY + 760;

  drawRoundedBox(
    ctx,
    cardX + 22,
    messageBoxY,
    cardW - 44,
    126,
    24,
    theme.messageFill,
    "rgba(225,210,180,0.7)",
    2
  );

  ctx.fillStyle = "#5b4838";
  ctx.textAlign = "center";
  ctx.font =
    "700 17px -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif";
  drawWrappedText(ctx, mainMessage, canvasWidth / 2, messageBoxY + 22, 360, 28, 4);

  let rowY = messageBoxY + 144;

  rows.forEach((row) => {
    drawExportInfoRow(ctx, {
      x: cardX + 22,
      y: rowY,
      width: cardW - 44,
      height: 78,
      label: row.label,
      value: row.value,
      accent,
    });

    rowY += 92;
  });

  // footer in card
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillStyle = "#4a3828";
  ctx.font =
    "900 22px -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif";
  ctx.fillText("Ryuge Coffee", canvasWidth / 2, cardY + cardH - 72);

  ctx.fillStyle = "#9b8a77";
  ctx.font =
    "700 15px -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Yu Gothic', sans-serif";
  ctx.fillText("@ryuge_coffee / ryuge.biz", canvasWidth / 2, cardY + cardH - 42);

  const dataUrl = canvas.toDataURL("image/png");

  const a = document.createElement("a");
  a.download = "coffee-omikuji.png";
  a.href = dataUrl;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function LangToggle({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const langs: Lang[] = ["ja", "en", "es"];

  return (
    <div className="flex gap-1 rounded-xl p-1" style={{ background: "rgba(60,30,10,0.06)" }}>
      {langs.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide transition-all duration-150"
          style={
            lang === l
              ? { background: "#C94B3A", color: "#FFF7F0" }
              : { background: "transparent", color: "#8A6A4A" }
          }
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function SteamLines({ animate }: { animate: boolean }) {
  return (
    <div className="flex gap-2 justify-center h-7 mb-0.5">
      <div className={`w-1 h-5 rounded-full bg-amber-700/30 origin-bottom ${animate ? "steam-1" : ""}`} />
      <div className={`w-1 h-6 rounded-full bg-amber-700/30 origin-bottom ${animate ? "steam-2" : ""}`} />
      <div className={`w-1 h-5 rounded-full bg-amber-700/30 origin-bottom ${animate ? "steam-3" : ""}`} />
    </div>
  );
}

function CharImg({ src, pose }: { src: string; pose: string }) {
  return (
    <div
      className="char-pop char-float flex justify-center"
      style={{
        margin: "12px 0 4px",
        minHeight: 215,
        alignItems: "center",
      }}
    >
      <img
        src={src}
        alt="character"
        draggable={false}
        style={{
          width: 220,
          height: 215,
          objectFit: "contain",
          transform: pose,
          filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.15))",
          display: "block",
          background: "transparent",
          border: "none",
          boxShadow: "none",
        }}
      />
    </div>
  );
}

function InfoRow({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div
      className="flex flex-col gap-0.5 rounded-2xl px-4 py-2.5"
      style={{ background: "rgba(255,255,255,0.55)", border: "1px solid rgba(200,180,150,0.28)" }}
    >
      <span className="text-[10px] font-medium tracking-wide" style={{ color: accent, opacity: 0.85 }}>
        {label}
      </span>
      <span className="text-sm font-semibold text-stone-700 leading-snug">{value}</span>
    </div>
  );
}

function NormalCardInner({ f, lang, pose }: { f: NormalFortune; lang: Lang; pose: string }) {
  const ui = UI[lang];

  return (
    <>
      <div className="pt-5 px-6 flex flex-col items-center gap-0.5">
        <span className="text-[10px] tracking-[0.25em] text-stone-400 uppercase">{ui.todayFortune}</span>
        <div
          className="text-5xl font-black leading-none mt-1"
          style={{
            color: f.rankColor,
            fontFamily: "'Noto Serif JP',serif",
            textShadow: `0 2px 14px ${f.rankAccent}55`,
          }}
        >
          {t(f.rank, lang)}
        </div>
        <span className="text-[11px] mt-0.5" style={{ color: f.rankColor, opacity: 0.6 }}>
          {t(f.rankReading, lang)}
        </span>
      </div>

      <CharImg src={f.image} pose={pose} />

      <div className="px-4 text-center mb-1">
        <p className="text-xs italic leading-relaxed" style={{ color: f.rankColor, opacity: 0.85 }}>
          「{t(f.charComment, lang)}」
        </p>
        <p className="text-[10px] text-stone-400 mt-0.5">{t(f.charName, lang)}</p>
      </div>

      <div className="px-4 pb-5 pt-2 flex flex-col gap-2">
        <div
          className="rounded-2xl px-4 py-3"
          style={{ background: "rgba(255,255,255,0.65)", border: `1px solid ${f.rankAccent}33` }}
        >
          <p className="text-[13px] leading-relaxed text-stone-700 text-center">{t(f.message, lang)}</p>
        </div>
        <InfoRow label={`☕ ${ui.cafeMenu}`} value={t(f.cafeMenu, lang)} accent={f.rankColor} />
        <InfoRow label={`🌍 ${ui.luckyOrigin}`} value={t(f.luckyOrigin, lang)} accent={f.rankColor} />
        <InfoRow label={`✨ ${ui.luckyAction}`} value={t(f.luckyAction, lang)} accent={f.rankColor} />
      </div>
    </>
  );
}

function EnmaCardInner({ f, lang, pose }: { f: EnmaFortune; lang: Lang; pose: string }) {
  const ui = UI[lang];

  return (
    <>
      <div className="pt-5 px-6 flex flex-col items-center gap-0.5">
        <span className="text-[10px] tracking-[0.25em] text-stone-400 uppercase">{ui.todayFortune}</span>
        <div
          className="text-5xl font-black leading-none mt-1"
          style={{
            color: f.rankColor,
            fontFamily: "'Noto Serif JP',serif",
            textShadow: `0 2px 16px ${f.rankAccent}66`,
          }}
        >
          {lang === "ja" ? "閻魔吉" : "Enma Kichi"}
        </div>
        <span className="text-[11px] mt-0.5" style={{ color: f.rankColor, opacity: 0.6 }}>
          {lang === "ja" ? "えんまきち" : "Enma Kichi"}
        </span>
        <span
          className="text-[10px] mt-1 px-3 py-0.5 rounded-full font-medium"
          style={{ background: `${f.rankAccent}22`, color: f.rankColor }}
        >
          {ui.rareLabel}
        </span>
      </div>

      <CharImg src={f.image} pose={pose} />

      <div className="px-4 text-center mb-1">
        <p className="text-xs italic leading-relaxed" style={{ color: f.rankColor, opacity: 0.85 }}>
          「{t(f.charComment, lang)}」
        </p>
        <p className="text-[10px] text-stone-400 mt-0.5">{t(f.charName, lang)}</p>
      </div>

      <div className="px-4 pb-5 pt-2 flex flex-col gap-2">
        <div
          className="rounded-2xl px-4 py-3"
          style={{ background: "rgba(255,255,255,0.65)", border: `1px solid ${f.rankAccent}44` }}
        >
          <p className="text-[13px] leading-relaxed text-stone-700 text-center">{t(f.enmaWord, lang)}</p>
        </div>
        <InfoRow label={`☕ ${ui.confMenu}`} value={t(f.confessionMenu, lang)} accent={f.rankColor} />
        <InfoRow label={`🔥 ${ui.deepRoast}`} value={t(f.deepRoast, lang)} accent={f.rankColor} />
        <InfoRow label={`🍃 ${ui.letGo}`} value={t(f.letGo, lang)} accent={f.rankColor} />
      </div>
    </>
  );
}

function TenjouGroupScene() {
  return (
    <div
      className="heaven-float relative z-10 flex justify-center py-2"
      style={{
        minHeight: 225,
        alignItems: "center",
      }}
    >
      <img
        src="/characters/tenjou-group.png"
        alt="天上吉"
        draggable={false}
        style={{
          width: 260,
          height: 220,
          objectFit: "contain",
          filter: "drop-shadow(0 10px 30px rgba(220,170,0,0.45))",
          display: "block",
          background: "transparent",
          border: "none",
          boxShadow: "none",
        }}
      />
    </div>
  );
}

function TenjouCardInner({ f, lang }: { f: TenjouFortune; lang: Lang }) {
  const ui = UI[lang];
  const gold = f.rankColor;

  return (
    <>
      <div
        className="heaven-shimmer pointer-events-none"
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          background: "linear-gradient(135deg,rgba(255,240,100,0.18) 0%,transparent 60%,rgba(255,220,50,0.12) 100%)",
          zIndex: 0,
        }}
      />

      <div className="relative z-10 pt-5 px-6 flex flex-col items-center gap-1">
        <span className="text-[10px] tracking-[0.28em] uppercase" style={{ color: "#A07800", opacity: 0.75 }}>
          ✨ {ui.todayFortune} ✨
        </span>
        <div
          className="text-5xl font-black leading-none mt-1"
          style={{
            color: gold,
            fontFamily: "'Noto Serif JP',serif",
            textShadow: "0 0 24px #FFD70099, 0 2px 8px #A0780044",
          }}
        >
          {lang === "ja" ? "天上吉" : "Tenjou Kichi"}
        </div>
        <span className="text-[11px] mt-0.5" style={{ color: gold, opacity: 0.6 }}>
          {lang === "ja" ? "てんじょうきち" : "Tenjou Kichi"}
        </span>
        <span
          className="text-[10px] mt-1.5 px-3 py-0.5 rounded-full font-bold tracking-wide"
          style={{ background: "#FFD70033", color: gold, border: "1px solid #D4A80066" }}
        >
          {ui.tenkokuLabel}
        </span>
      </div>

      <TenjouGroupScene />

      <div className="relative z-10 px-4 pb-5 pt-2 flex flex-col gap-2">
        <div
          className="rounded-2xl px-4 py-3"
          style={{ background: "rgba(255,255,255,0.6)", border: "1px solid #D4A80044" }}
        >
          <p className="text-[13px] leading-relaxed text-stone-700 text-center">{t(f.message, lang)}</p>
        </div>
        <InfoRow label={`☕ ${ui.cafeMenu}`} value={t(f.cafeMenu, lang)} accent={gold} />
        <InfoRow label={`🌍 ${ui.luckyOrigin}`} value={t(f.luckyOrigin, lang)} accent={gold} />
        <InfoRow label={`✨ ${ui.blessWord}`} value={t(f.blessWord, lang)} accent={gold} />
      </div>
    </>
  );
}

// ─── Save Button ──────────────────────────────────────────────────────────────

function SaveButton({ fortune, lang, label }: { fortune: Fortune; lang: Lang; label: string }) {
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (saving) return;

    setSaving(true);

    try {
      if ("fonts" in document) {
        await document.fonts.ready;
      }

      await saveCoffeeOmikujiCanvas(fortune, lang);
    } catch (error) {
      console.error("画像保存に失敗しました", error);
      alert("画像保存に失敗しました。もう一度お試しください。");
    } finally {
      setSaving(false);
    }
  }

  return (
    <button onClick={handleSave} disabled={saving} className="save-button">
      <span className="save-button-icon">{saving ? "…" : "↓"}</span>
      <span>{saving ? UI[lang].savingBtn : label}</span>
    </button>
  );
}

// ─── Fortune Card ─────────────────────────────────────────────────────────────

function FortuneCard({ fortune, lang, cardKey }: { fortune: Fortune; lang: Lang; cardKey: number }) {
  const [pose] = useState(() => randomPose());

  return (
    <div key={cardKey} className="card-reveal w-full max-w-xs mx-auto flex flex-col gap-3">
      <div
        className="rounded-3xl overflow-hidden shadow-xl relative"
        style={{ background: fortune.rankBg, border: `2px solid ${fortune.rankAccent}44` }}
      >
        <div className="flex items-center justify-center gap-1.5 pt-3 pb-0">
          <span className="text-base">☕</span>
          <span className="text-[10px] tracking-[0.2em] text-stone-400 uppercase font-medium">Coffee Omikuji</span>
        </div>

        {fortune.kind === "normal" ? (
          <NormalCardInner f={fortune} lang={lang} pose={pose} />
        ) : fortune.kind === "enma" ? (
          <EnmaCardInner f={fortune} lang={lang} pose={pose} />
        ) : (
          <TenjouCardInner f={fortune} lang={lang} />
        )}
      </div>

      <SaveButton fortune={fortune} lang={lang} label={UI[lang].saveBtn} />
    </div>
  );
}

// ─── Character Parade ─────────────────────────────────────────────────────────

const allCharacters = [
  { src: "/characters/daikichi-usamiku.png", label: "大吉" },
  { src: "/characters/chukichi-usamiku.png", label: "中吉" },
  { src: "/characters/shokichi-ryuenma.png", label: "小吉" },
  { src: "/characters/suekichi-ryuenma.png", label: "末吉" },
  { src: "/characters/kujichi-usamiku.png", label: "苦吉" },
  { src: "/characters/chibienma.png", label: "閻魔吉" },
];

const mysteryChars = [
  "/characters/daikichi-usamiku.png",
  "/characters/shokichi-ryuenma.png",
  "/characters/chibienma.png",
];

function CharParade({ hidden }: { hidden: boolean }) {
  if (hidden) return null;

  return (
    <div className="w-full flex flex-col items-center gap-2">
      <div className="flex justify-center gap-1.5 flex-wrap">
        {allCharacters.map((c, i) => (
          <div key={c.label} className="flex flex-col items-center gap-0.5" style={{ animationDelay: `${i * 0.08}s` }}>
            <img
              src={c.src}
              alt={c.label}
              draggable={false}
              style={{
                height: 64,
                width: "auto",
                filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.13))",
                background: "transparent",
                border: "none",
                boxShadow: "none",
              }}
            />
            <span className="text-[9px] text-stone-400 font-medium">{c.label}</span>
          </div>
        ))}

        <div className="flex flex-col items-center gap-0.5">
          <div
            style={{
              position: "relative",
              width: 70,
              height: 64,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
            }}
          >
            {mysteryChars.map((src, i) => (
              <img
                key={i}
                src={src}
                alt="???"
                draggable={false}
                className="mystery-glow"
                style={{
                  height: 46,
                  width: "auto",
                  position: "absolute",
                  bottom: 0,
                  left: "50%",
                  transform: `translateX(calc(-50% + ${(i - 1) * 18}px)) rotate(${(i - 1) * 6}deg)`,
                  filter: "brightness(0) saturate(0)",
                  zIndex: i,
                  animationDelay: `${i * 0.6}s`,
                }}
              />
            ))}
          </div>
          <span className="text-[9px] font-bold tracking-widest" style={{ color: "#B8A000" }}>
            ？？？
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Social Links ─────────────────────────────────────────────────────────────

const TENJOU_PROB_TITLE = 0.01;

function SocialLinks({
  onInstagram,
  onSite,
}: {
  onInstagram: () => void;
  onSite: () => void;
}) {
  return (
    <div className="flex gap-2 w-full">
      <button
        onClick={onInstagram}
        className="flex-1 flex items-center justify-center gap-1.5 rounded-2xl py-2.5 px-3 text-xs font-bold transition-all duration-150 hover:opacity-80 active:scale-95"
        style={{ background: "linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)", color: "#fff" }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
        @ryuge_coffee
      </button>

      <button
        onClick={onSite}
        className="flex-1 flex items-center justify-center gap-1.5 rounded-2xl py-2.5 px-3 text-xs font-bold transition-all duration-150 hover:opacity-80 active:scale-95"
        style={{ background: "rgba(60,30,10,0.08)", color: "#6A4A2A", border: "1.5px solid rgba(139,90,43,0.25)" }}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        ryuge.biz
      </button>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [lang, setLang] = useState<Lang>("ja");
  const [result, setResult] = useState<Fortune | null>(null);
  const [loading, setLoading] = useState(false);
  const [cardKey, setCardKey] = useState(0);
  const [titlePop, setTitlePop] = useState(false);
  const ui = UI[lang];

  function draw() {
    if (loading) return;

    setLoading(true);
    setResult(null);

    setTimeout(() => {
      setResult(pickFortune());
      setCardKey((k) => k + 1);
      setLoading(false);
    }, 1100);
  }

  function triggerTenjou() {
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      setResult(tenjouFortune);
      setCardKey((k) => k + 1);
      setLoading(false);
    }, 1100);
  }

  function handleTitleClick() {
    if (loading) return;

    if (Math.random() < TENJOU_PROB_TITLE) {
      triggerTenjou();
    } else {
      setTitlePop(true);
      setTimeout(() => setTitlePop(false), 400);
    }
  }

  function handleInstagramClick() {
    window.open("https://instagram.com/ryuge_coffee", "_blank", "noopener,noreferrer");
  }

  function handleSiteClick() {
    window.open("https://ryuge.biz", "_blank", "noopener,noreferrer");
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center px-4 py-8 gap-5"
      style={{ background: "linear-gradient(170deg,#FFF7F0 0%,#F5EDD8 100%)" }}
    >
      <div className="w-full max-w-xs mx-auto flex flex-col items-center gap-5">
        <LangToggle lang={lang} setLang={setLang} />

        <div className="text-center">
          <p className="text-[10px] tracking-[0.25em] text-stone-400 uppercase mb-0.5">Coffee Fortune</p>

          <h1
            className="text-3xl font-black tracking-tight select-none"
            style={{ color: "#3A2510", fontFamily: "'Noto Serif JP',serif", cursor: result ? "pointer" : "default" }}
            onClick={() => {
              if (result) setResult(null);
            }}
          >
            {ui.appTitle}
          </h1>

          <p
            className={`text-[11px] font-medium mt-1 select-none${titlePop ? " title-pop" : ""}`}
            style={{ color: "#C94B3A", cursor: "default" }}
            onClick={handleTitleClick}
          >
            珈琲おみくじ By Ryuge Coffee
          </p>

          <p className="mt-1.5 text-xs text-stone-400 leading-relaxed whitespace-pre-line">{ui.appSub}</p>
        </div>

        <CharParade hidden={!!result || loading} />

        {!result && !loading && (
          <div className="flex flex-col items-center">
            <SteamLines animate={true} />
            <div className="text-6xl">☕</div>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center">
            <SteamLines animate={false} />
            <div className="text-6xl spinning">☕</div>
          </div>
        )}

        <button
          onClick={draw}
          disabled={loading}
          className="btn-fortune w-full rounded-2xl py-4 px-8 text-base font-bold transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
          style={{
            background: "linear-gradient(135deg,#C94B3A,#D0845E)",
            color: "#FFF7F0",
            fontFamily: "'Noto Serif JP',serif",
            letterSpacing: "0.15em",
          }}
        >
          {loading ? ui.btnDrawing : result ? ui.btnAgain : ui.btnDraw}
        </button>

        {result && <FortuneCard fortune={result} lang={lang} cardKey={cardKey} />}

        <SocialLinks onInstagram={handleInstagramClick} onSite={handleSiteClick} />

        <p className="bottom-copy">{ui.footer}</p>
      </div>
    </div>
  );
}