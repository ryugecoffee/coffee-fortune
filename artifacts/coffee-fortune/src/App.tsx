import { useState } from "react";
import "./index.css";

type CharacterKey = "usamiku" | "ryuenma" | "chienma";

type Fortune = {
  rank: string;
  rankReading: string;
  rankColor: string;
  rankBg: string;
  rankBorder: string;
  message: string;
  advice: string;
  coffee: string;
  character: CharacterKey;
  characterName: string;
  characterComment: string;
};

const fortunes: Fortune[] = [
  {
    rank: "大吉",
    rankReading: "だいきち",
    rankColor: "#C94B3A",
    rankBg: "#FFF7F0",
    rankBorder: "#D0BA5E",
    message: "今日は最高の一日！すべてのことがうまくいく予感。思いきって行動すれば、大きなチャンスをつかめます。",
    advice: "自分を信じて、思いきり前に進みましょう！",
    coffee: "エスプレッソ",
    character: "usamiku",
    characterName: "うさみく",
    characterComment: "おみくじ大吉！今日はすごくいいことがあるよ☆",
  },
  {
    rank: "中吉",
    rankReading: "ちゅうきち",
    rankColor: "#C94B3A",
    rankBg: "#FFF7F0",
    rankBorder: "#E9D6B8",
    message: "穏やかで充実した一日になりそう。大切な人と過ごす時間が運気を高めてくれます。",
    advice: "感謝の気持ちを忘れずに。周りの人を大切に。",
    coffee: "カフェラテ",
    character: "usamiku",
    characterName: "うさみく",
    characterComment: "今日もいい日になるよ。ほっと一息ついてね♪",
  },
  {
    rank: "吉",
    rankReading: "きち",
    rankColor: "#7A6B2A",
    rankBg: "#FFFDF5",
    rankBorder: "#D0BA5E",
    message: "コツコツと積み上げた努力が少しずつ花開きます。焦らずじっくり取り組むことで良い結果が生まれます。",
    advice: "深呼吸して、丁寧に一歩一歩進もう。",
    coffee: "ドリップコーヒー",
    character: "ryuenma",
    characterName: "りゅうえんま",
    characterComment: "一ものやさしい味のように、じっくり向き合おう。",
  },
  {
    rank: "小吉",
    rankReading: "しょうきち",
    rankColor: "#5A7A4A",
    rankBg: "#F5FFF5",
    rankBorder: "#8BBE5C",
    message: "小さな幸せが積み重なる一日。身近なところに喜びが隠れています。気づいてあげると運気アップ。",
    advice: "小さなことに感謝する心を大切にしよう。",
    coffee: "カプチーノ",
    character: "ryuenma",
    characterName: "りゅうえんま",
    characterComment: "深煎りって奥が深い…小さな幸せを見つけよう。",
  },
  {
    rank: "末吉",
    rankReading: "すえきち",
    rankColor: "#4A6A8A",
    rankBg: "#F5F8FF",
    rankBorder: "#8AABE5",
    message: "今はまだ種まきの時期。今日の行動が未来の幸運につながります。急がず、着実に進みましょう。",
    advice: "今日の小さな一歩が、未来の大きな一歩になる。",
    coffee: "アイスコーヒー",
    character: "usamiku",
    characterName: "うさみく",
    characterComment: "どんな運勢かな？未来は自分で変えていけるよ！",
  },
  {
    rank: "凶",
    rankReading: "きょう",
    rankColor: "#6A3A3A",
    rankBg: "#FFF5F5",
    rankBorder: "#C94B3A",
    message: "今日は少し慎重に行動しましょう。無理をせず、体と心を大切にする日です。休むことも大切な選択。",
    advice: "焦らず慌てず、まず深呼吸。今日は休む勇気も大切。",
    coffee: "コールドブリュー",
    character: "chienma",
    characterName: "ちびえんま",
    characterComment: "ふむ、見通しよし！今日は慎重にな。",
  },
  {
    rank: "大凶",
    rankReading: "だいきょう",
    rankColor: "#3A3A6A",
    rankBg: "#F5F5FF",
    rankBorder: "#6A6AC9",
    message: "試練の時ですが、これを乗り越えた先に大きな成長が待っています。今日は守りを固め、明日に備えましょう。",
    advice: "心を正して、一歩一歩。試練は必ず終わる。",
    coffee: "ブラックコーヒー",
    character: "chienma",
    characterName: "ちびえんま",
    characterComment: "問題児よ、覚悟はよいか。でも必ず乗り越えられるぞ！",
  },
];

const characterCrop: Record<CharacterKey, { bgPos: string; bgSize: string }> = {
  usamiku:  { bgSize: "506px 380px", bgPos: "-10px -38px" },
  ryuenma:  { bgSize: "506px 380px", bgPos: "-12px -118px" },
  chienma:  { bgSize: "506px 380px", bgPos: "-12px -230px" },
};

function CharacterDisplay({ characterKey, name }: { characterKey: CharacterKey; name: string }) {
  const crop = characterCrop[characterKey];
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className="rounded-2xl overflow-hidden shadow-inner"
        style={{
          width: 160,
          height: 140,
          backgroundImage: "url('/characters.png')",
          backgroundSize: crop.bgSize,
          backgroundPosition: crop.bgPos,
          backgroundRepeat: "no-repeat",
          backgroundColor: "#FFF7F0",
        }}
      />
      <span className="text-xs text-muted-foreground font-medium tracking-wide">{name}</span>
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

function FortuneResult({ fortune, cardKey }: { fortune: Fortune; cardKey: number }) {
  return (
    <div key={cardKey} className="fade-in-up w-full max-w-xs mx-auto">
      <div
        className="rounded-3xl border-2 overflow-hidden shadow-lg"
        style={{ borderColor: fortune.rankBorder, background: fortune.rankBg }}
      >
        <div
          className="px-6 pt-6 pb-4 flex flex-col items-center gap-3"
          style={{ background: `linear-gradient(160deg, ${fortune.rankBg}, #FFF7F0)` }}
        >
          <div className="flex flex-col items-center">
            <span className="text-xs tracking-[0.25em] text-stone-400 mb-1">本日の運勢</span>
            <div
              className="text-5xl font-black tracking-tight leading-none"
              style={{ color: fortune.rankColor, fontFamily: "'Noto Serif JP', serif", textShadow: "0 2px 8px rgba(0,0,0,0.08)" }}
            >
              {fortune.rank}
            </div>
            <span className="text-xs mt-0.5" style={{ color: fortune.rankColor, opacity: 0.7 }}>
              {fortune.rankReading}
            </span>
          </div>

          <CharacterDisplay characterKey={fortune.character} name={fortune.characterName} />

          <p
            className="text-xs italic text-center px-2"
            style={{ color: fortune.rankColor, opacity: 0.85 }}
          >
            「{fortune.characterComment}」
          </p>
        </div>

        <div className="px-5 pb-5 pt-3 flex flex-col gap-3">
          <div className="rounded-2xl bg-white/60 border border-stone-200/60 p-4">
            <p className="text-sm leading-relaxed text-stone-700 text-center">{fortune.message}</p>
          </div>

          <div className="rounded-xl bg-white/50 border border-stone-200/40 px-4 py-3 flex items-start gap-2">
            <span className="text-base mt-0.5">💡</span>
            <p className="text-xs leading-relaxed text-stone-600">{fortune.advice}</p>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-white/50 border border-stone-200/40 px-4 py-2.5">
            <span className="text-base">☕</span>
            <div>
              <span className="text-xs text-stone-400 block leading-none mb-0.5">今日のコーヒー</span>
              <span className="text-sm font-semibold text-stone-700">{fortune.coffee}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [result, setResult] = useState<Fortune | null>(null);
  const [loading, setLoading] = useState(false);
  const [cardKey, setCardKey] = useState(0);

  function draw() {
    if (loading) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const pick = fortunes[Math.floor(Math.random() * fortunes.length)];
      setResult(pick);
      setCardKey((k) => k + 1);
      setLoading(false);
    }, 1100);
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center px-4 py-10 gap-6"
      style={{ background: "linear-gradient(170deg, #FFF7F0 0%, #F5EDD8 100%)" }}
    >
      <div className="w-full max-w-xs mx-auto flex flex-col items-center gap-6">
        <div className="text-center">
          <p className="text-xs tracking-[0.3em] text-stone-400 uppercase mb-1">Coffee Fortune</p>
          <h1
            className="text-3xl font-black tracking-tight"
            style={{ color: "#3A2510", fontFamily: "'Noto Serif JP', serif" }}
          >
            コーヒーおみくじ
          </h1>
          <p className="mt-2 text-xs text-stone-400 leading-relaxed">
            一杯のコーヒーと、ちいさなおみくじで<br />今日のあなたに、やさしいひとことを。
          </p>
        </div>

        <div className="flex flex-col items-center">
          <SteamLines animate={!loading} />
          <div className={`text-7xl transition-transform duration-200 ${loading ? "spinning" : ""}`}>☕</div>
        </div>

        <button
          onClick={draw}
          disabled={loading}
          className="btn-fortune w-full rounded-2xl py-4 px-8 text-base font-bold tracking-widest transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
          style={{
            background: "linear-gradient(135deg, #C94B3A, #D0845E)",
            color: "#FFF7F0",
            fontFamily: "'Noto Serif JP', serif",
            letterSpacing: "0.2em",
          }}
        >
          {loading ? "占い中…" : result ? "もう一度引く" : "おみくじを引く"}
        </button>

        {result && <FortuneResult fortune={result} cardKey={cardKey} />}

        <p className="text-xs text-stone-400/70 text-center pb-4">
          毎朝のコーヒータイムにお楽しみください
        </p>
      </div>
    </div>
  );
}
