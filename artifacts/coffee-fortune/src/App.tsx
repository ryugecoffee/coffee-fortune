import { useState } from "react";
import "./index.css";

type CharacterKey = "usamiku" | "ryuenma" | "chibienma";

type Fortune = {
  rank: string;
  rankReading: string;
  rankColor: string;
  rankBg: string;
  rankAccent: string;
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
    rankBg: "linear-gradient(160deg, #FFF7F0 0%, #FFF0E0 100%)",
    rankAccent: "#D0BA5E",
    message: "今日は最高の一日！すべてのことがうまくいく予感。思いきって行動すれば、大きなチャンスをつかめます。",
    advice: "自分を信じて、思いきり前に進みましょう！",
    coffee: "エスプレッソ",
    character: "usamiku",
    characterName: "うさみく",
    characterComment: "おみくじ大吉！今日はすごくいいことあるよ ☆",
  },
  {
    rank: "中吉",
    rankReading: "ちゅうきち",
    rankColor: "#B87A28",
    rankBg: "linear-gradient(160deg, #FFFDF5 0%, #FFF8E0 100%)",
    rankAccent: "#D0BA5E",
    message: "穏やかで充実した一日になりそう。大切な人と過ごす時間が運気を高めてくれます。",
    advice: "感謝の気持ちを忘れずに。周りの人を大切に。",
    coffee: "カフェラテ",
    character: "usamiku",
    characterName: "うさみく",
    characterComment: "今日もいい日になるよ。ほっと一息ついてね ♪",
  },
  {
    rank: "吉",
    rankReading: "きち",
    rankColor: "#4A7A3A",
    rankBg: "linear-gradient(160deg, #F5FFF5 0%, #EDFAED 100%)",
    rankAccent: "#8BBE5C",
    message: "コツコツと積み上げた努力が少しずつ花開きます。焦らずじっくり取り組むことで良い結果が生まれます。",
    advice: "深呼吸して、丁寧に一歩一歩進もう。",
    coffee: "ドリップコーヒー",
    character: "usamiku",
    characterName: "うさみく",
    characterComment: "うれしい！今日も一緒に頑張ろうね ♡",
  },
  {
    rank: "小吉",
    rankReading: "しょうきち",
    rankColor: "#3A6A8A",
    rankBg: "linear-gradient(160deg, #F5F8FF 0%, #EAF2FA 100%)",
    rankAccent: "#8AABE5",
    message: "小さな幸せが積み重なる一日。身近なところに喜びが隠れています。気づいてあげると運気アップ。",
    advice: "小さなことに感謝する心を大切にしよう。",
    coffee: "カプチーノ",
    character: "usamiku",
    characterName: "うさみく",
    characterComment: "ありがとう！小さな幸せ、大切にしてね ✿",
  },
  {
    rank: "末吉",
    rankReading: "すえきち",
    rankColor: "#7A5A8A",
    rankBg: "linear-gradient(160deg, #FAF5FF 0%, #F3EAFA 100%)",
    rankAccent: "#C0A0E5",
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
    rankColor: "#8A6A2A",
    rankBg: "linear-gradient(160deg, #FFFAF0 0%, #FFF3D8 100%)",
    rankAccent: "#C9A03A",
    message: "今日は少し慎重に行動しましょう。無理をせず、体と心を大切にする日です。休むことも大切な選択。",
    advice: "焦らず慌てず、まず深呼吸。今日は休む勇気も大切。",
    coffee: "コールドブリュー",
    character: "ryuenma",
    characterName: "りゅうえんま",
    characterComment: "一ものやさしい味…今日はじっくり向き合おう。",
  },
  {
    rank: "大凶",
    rankReading: "だいきょう",
    rankColor: "#7A2A2A",
    rankBg: "linear-gradient(160deg, #FFF5F5 0%, #FAECEC 100%)",
    rankAccent: "#C94B3A",
    message: "試練の時ですが、これを乗り越えた先に大きな成長が待っています。今日は守りを固め、明日に備えましょう。",
    advice: "心を正して、一歩一歩。試練は必ず終わる。",
    coffee: "ブラックコーヒー",
    character: "chibienma",
    characterName: "ちびえんま",
    characterComment: "問題児よ、覚悟はよいか。でも必ず乗り越えられるぞ！",
  },
];

function CharacterImage({
  characterKey,
  animate,
}: {
  characterKey: CharacterKey;
  animate: boolean;
}) {
  const src = `/characters/${characterKey}.png`;
  return (
    <div className="relative flex justify-center items-end" style={{ height: 200 }}>
      <img
        src={src}
        alt={characterKey}
        className={`select-none ${animate ? "character-float char-pop" : ""}`}
        style={{
          height: 180,
          width: "auto",
          objectFit: "contain",
          filter: "drop-shadow(0 12px 24px rgba(60,30,10,0.18)) drop-shadow(0 4px 8px rgba(60,30,10,0.12))",
        }}
        draggable={false}
      />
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

function FortuneCard({
  fortune,
  cardKey,
}: {
  fortune: Fortune;
  cardKey: number;
}) {
  return (
    <div key={cardKey} className="card-reveal w-full max-w-xs mx-auto">
      <div
        className="rounded-3xl overflow-hidden shadow-xl"
        style={{
          background: fortune.rankBg,
          border: `2px solid ${fortune.rankAccent}55`,
        }}
      >
        <div className="pt-6 pb-2 px-6 flex flex-col items-center gap-1">
          <p className="text-xs tracking-[0.25em] text-stone-400">本日の運勢</p>
          <div
            className="text-5xl font-black leading-none"
            style={{
              color: fortune.rankColor,
              fontFamily: "'Noto Serif JP', serif",
              textShadow: `0 2px 12px ${fortune.rankAccent}66`,
            }}
          >
            {fortune.rank}
          </div>
          <span className="text-xs" style={{ color: fortune.rankColor, opacity: 0.65 }}>
            {fortune.rankReading}
          </span>
        </div>

        <div className="px-4 py-1">
          <CharacterImage characterKey={fortune.character} animate={true} />
        </div>

        <div className="px-2 pb-1 text-center">
          <p
            className="text-xs italic"
            style={{ color: fortune.rankColor, opacity: 0.8 }}
          >
            「{fortune.characterComment}」
          </p>
          <p className="text-[10px] text-stone-400 mt-0.5">{fortune.characterName}</p>
        </div>

        <div className="px-5 pb-5 pt-3 flex flex-col gap-3">
          <div
            className="rounded-2xl px-4 py-3"
            style={{ background: "rgba(255,255,255,0.65)", border: `1px solid ${fortune.rankAccent}33` }}
          >
            <p className="text-sm leading-relaxed text-stone-700 text-center">{fortune.message}</p>
          </div>

          <div className="flex items-start gap-2 rounded-xl px-4 py-3" style={{ background: "rgba(255,255,255,0.5)", border: "1px solid rgba(200,180,150,0.3)" }}>
            <span className="text-base mt-0.5">💡</span>
            <p className="text-xs leading-relaxed text-stone-600">{fortune.advice}</p>
          </div>

          <div className="flex items-center gap-2 rounded-xl px-4 py-2.5" style={{ background: "rgba(255,255,255,0.5)", border: "1px solid rgba(200,180,150,0.3)" }}>
            <span className="text-base">☕</span>
            <div>
              <span className="text-[10px] text-stone-400 block leading-none mb-0.5">今日のコーヒー</span>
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
          <div className={`text-7xl ${loading ? "spinning" : ""}`}>☕</div>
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

        {result && <FortuneCard fortune={result} cardKey={cardKey} />}

        <p className="text-xs text-stone-400/70 text-center pb-4">
          毎朝のコーヒータイムにお楽しみください
        </p>
      </div>
    </div>
  );
}
