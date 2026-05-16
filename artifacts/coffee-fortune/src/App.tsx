import { useState } from "react";
import "./index.css";

type CharacterKey = "usamiku" | "ryuenma" | "chibienma";

type NormalFortune = {
  kind: "normal";
  rank: string;
  rankReading: string;
  rankColor: string;
  rankBg: string;
  rankAccent: string;
  cafeMenu: string;
  message: string;
  luckyVariety: string;
  luckyAction: string;
  character: CharacterKey;
  characterName: string;
  characterComment: string;
};

type EnmaFortune = {
  kind: "enma";
  rank: "閻魔";
  rankReading: "えんま";
  rankColor: string;
  rankBg: string;
  rankAccent: string;
  confessionMenu: string;
  enmaWord: string;
  deepRoast: string;
  letGo: string;
  character: "chibienma";
  characterName: "ちびえんま";
  characterComment: string;
};

type Fortune = NormalFortune | EnmaFortune;

const normalFortunes: NormalFortune[] = [
  {
    kind: "normal",
    rank: "大吉",
    rankReading: "だいきち",
    rankColor: "#C94B3A",
    rankBg: "linear-gradient(160deg,#FFF7F0,#FFF0E0)",
    rankAccent: "#D0BA5E",
    cafeMenu: "シングルオリジン エスプレッソ",
    message: "すべてのことがうまくいく最高の一日！思いきって行動すれば大きなチャンスをつかめます。",
    luckyVariety: "エチオピア イルガチェフェ",
    luckyAction: "新しいことを一つ始める",
    character: "usamiku",
    characterName: "うさみく",
    characterComment: "おみくじ大吉！今日はすごくいいことあるよ ☆",
  },
  {
    kind: "normal",
    rank: "中吉",
    rankReading: "ちゅうきち",
    rankColor: "#B87A28",
    rankBg: "linear-gradient(160deg,#FFFDF5,#FFF8E0)",
    rankAccent: "#D0BA5E",
    cafeMenu: "カフェラテ（ハンドドリップ）",
    message: "穏やかで充実した一日に。大切な人と過ごす時間が運気を高めてくれます。",
    luckyVariety: "コロンビア スプレモ",
    luckyAction: "感謝を一言伝える",
    character: "usamiku",
    characterName: "うさみく",
    characterComment: "今日もいい日になるよ。ほっと一息ついてね ♪",
  },
  {
    kind: "normal",
    rank: "小吉",
    rankReading: "しょうきち",
    rankColor: "#4A7A3A",
    rankBg: "linear-gradient(160deg,#F5FFF5,#EDFAED)",
    rankAccent: "#8BBE5C",
    cafeMenu: "フラットホワイト",
    message: "小さな幸せが積み重なる一日。身近なところに喜びが隠れています。",
    luckyVariety: "ケニア AA",
    luckyAction: "いつもと違う道を歩く",
    character: "usamiku",
    characterName: "うさみく",
    characterComment: "小さな幸せ、大切にしてね ✿",
  },
  {
    kind: "normal",
    rank: "末吉",
    rankReading: "すえきち",
    rankColor: "#7A5A8A",
    rankBg: "linear-gradient(160deg,#FAF5FF,#F3EAFA)",
    rankAccent: "#C0A0E5",
    cafeMenu: "アイスドリップコーヒー",
    message: "今はまだ種まきの時期。今日の積み重ねが未来の幸運につながります。",
    luckyVariety: "グアテマラ アンティグア",
    luckyAction: "明日の準備を今日のうちに",
    character: "usamiku",
    characterName: "うさみく",
    characterComment: "未来は自分で変えていけるよ！一緒にがんばろ ✦",
  },
  {
    kind: "normal",
    rank: "苦吉",
    rankReading: "くきち",
    rankColor: "#8A6A2A",
    rankBg: "linear-gradient(160deg,#FFFAF0,#FFF3D8)",
    rankAccent: "#C9A03A",
    cafeMenu: "深煎りブラックコーヒー",
    message: "苦みの奥に広がる余韻のように、今日の苦労はきっと後で甘くなる。焦らずじっくり向き合おう。",
    luckyVariety: "マンデリン G1",
    luckyAction: "苦手なことに少しだけ向き合う",
    character: "ryuenma",
    characterName: "りゅうえんま",
    characterComment: "深煎りって奥が深い…苦みの先に豊かさがあるよ。",
  },
];

const enmaFortune: EnmaFortune = {
  kind: "enma",
  rank: "閻魔",
  rankReading: "えんま",
  rankColor: "#7A1A1A",
  rankBg: "linear-gradient(160deg,#FFF0F0,#FAE8E8)",
  rankAccent: "#C94B3A",
  confessionMenu: "閻魔ブレンド（最深煎り）",
  enmaWord: "今日は言い訳をやめ、心を正せ。一杯のコーヒーとともに、自分に正直になる日だ。",
  deepRoast: "インドネシア マンデリン トバコ",
  letGo: "抱えてきた後悔・言い訳・執着のひとつ",
  character: "chibienma",
  characterName: "ちびえんま",
  characterComment: "判決の前に一杯…今日は懺悔の日じゃ。",
};

function pickFortune(): Fortune {
  if (Math.random() < 0.03) return enmaFortune;
  return normalFortunes[Math.floor(Math.random() * normalFortunes.length)];
}

const poseVariants = [
  { rotate: -6, scale: 0.97, y: -3, flip: false },
  { rotate: -4, scale: 1.00, y:  2, flip: false },
  { rotate: -2, scale: 1.02, y: -5, flip: true  },
  { rotate:  0, scale: 1.00, y:  0, flip: false },
  { rotate:  2, scale: 1.03, y: -2, flip: false },
  { rotate:  4, scale: 0.98, y:  4, flip: true  },
  { rotate:  6, scale: 1.01, y: -4, flip: false },
];

function randomPoseTransform() {
  const v = poseVariants[Math.floor(Math.random() * poseVariants.length)];
  const flip = v.flip ? " scaleX(-1)" : "";
  return `rotate(${v.rotate}deg) scale(${v.scale}) translateY(${v.y}px)${flip}`;
}

function CharacterDisplay({
  characterKey,
  poseTransform,
}: {
  characterKey: CharacterKey;
  poseTransform: string;
}) {
  return (
    <div className="char-pop char-float flex justify-center" style={{ marginTop: 8, marginBottom: 0 }}>
      <img
        src={`/characters/${characterKey}.png`}
        alt={characterKey}
        draggable={false}
        style={{
          height: 190,
          width: "auto",
          display: "block",
          background: "none",
          border: "none",
          boxShadow: "none",
          outline: "none",
          transform: poseTransform,
          filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.15))",
          userSelect: "none",
        }}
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

function Row({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div
      className="flex flex-col gap-0.5 rounded-xl px-4 py-2.5"
      style={{ background: "rgba(255,255,255,0.55)", border: "1px solid rgba(200,180,150,0.28)" }}
    >
      <span className="text-[10px] tracking-wide" style={{ color: accent, opacity: 0.8 }}>{label}</span>
      <span className="text-sm font-semibold text-stone-700 leading-snug">{value}</span>
    </div>
  );
}

function NormalCard({ f, pose }: { f: NormalFortune; pose: string }) {
  return (
    <>
      <div className="pt-5 pb-0 px-6 flex flex-col items-center gap-0.5">
        <span className="text-xs tracking-[0.25em] text-stone-400">本日の運勢</span>
        <div
          className="text-5xl font-black leading-none mt-1"
          style={{ color: f.rankColor, fontFamily: "'Noto Serif JP',serif", textShadow: `0 2px 12px ${f.rankAccent}55` }}
        >
          {f.rank}
        </div>
        <span className="text-xs mt-0.5" style={{ color: f.rankColor, opacity: 0.6 }}>{f.rankReading}</span>
      </div>

      <CharacterDisplay characterKey={f.character} poseTransform={pose} />

      <div className="px-3 pb-1 text-center -mt-1">
        <p className="text-xs italic leading-relaxed" style={{ color: f.rankColor, opacity: 0.85 }}>
          「{f.characterComment}」
        </p>
        <p className="text-[10px] text-stone-400 mt-0.5">{f.characterName}</p>
      </div>

      <div className="px-4 pb-5 pt-3 flex flex-col gap-2">
        <div className="rounded-2xl px-4 py-3" style={{ background: "rgba(255,255,255,0.6)", border: `1px solid ${f.rankAccent}33` }}>
          <p className="text-sm leading-relaxed text-stone-700 text-center">{f.message}</p>
        </div>
        <Row label="☕ 今日のカフェメニュー" value={f.cafeMenu} accent={f.rankColor} />
        <Row label="🌿 ラッキー品種" value={f.luckyVariety} accent={f.rankColor} />
        <Row label="✨ ラッキー行動" value={f.luckyAction} accent={f.rankColor} />
      </div>
    </>
  );
}

function EnmaCard({ f, pose }: { f: EnmaFortune; pose: string }) {
  return (
    <>
      <div className="pt-5 pb-0 px-6 flex flex-col items-center gap-0.5">
        <span className="text-xs tracking-[0.25em] text-stone-400">本日の運勢</span>
        <div
          className="text-5xl font-black leading-none mt-1"
          style={{ color: f.rankColor, fontFamily: "'Noto Serif JP',serif", textShadow: `0 2px 16px ${f.rankAccent}66` }}
        >
          {f.rank}
        </div>
        <span className="text-xs mt-0.5" style={{ color: f.rankColor, opacity: 0.6 }}>{f.rankReading}</span>
        <span className="text-[10px] mt-1 px-3 py-0.5 rounded-full" style={{ background: `${f.rankAccent}22`, color: f.rankColor }}>
          レア出現 ✦ 本日は懺悔の日
        </span>
      </div>

      <CharacterDisplay characterKey={f.character} poseTransform={pose} />

      <div className="px-3 pb-1 text-center -mt-1">
        <p className="text-xs italic leading-relaxed" style={{ color: f.rankColor, opacity: 0.85 }}>
          「{f.characterComment}」
        </p>
        <p className="text-[10px] text-stone-400 mt-0.5">{f.characterName}</p>
      </div>

      <div className="px-4 pb-5 pt-3 flex flex-col gap-2">
        <div className="rounded-2xl px-4 py-3" style={{ background: "rgba(255,255,255,0.6)", border: `1px solid ${f.rankAccent}44` }}>
          <p className="text-sm leading-relaxed text-stone-700 text-center">{f.enmaWord}</p>
        </div>
        <Row label="☕ 今日の懺悔メニュー" value={f.confessionMenu} accent={f.rankColor} />
        <Row label="🔥 本日の深煎り" value={f.deepRoast} accent={f.rankColor} />
        <Row label="🍃 今日手放すこと" value={f.letGo} accent={f.rankColor} />
      </div>
    </>
  );
}

function FortuneCard({ fortune, cardKey }: { fortune: Fortune; cardKey: number }) {
  const [pose] = useState(() => randomPoseTransform());
  return (
    <div key={cardKey} className="card-reveal w-full max-w-xs mx-auto">
      <div
        className="rounded-3xl overflow-hidden shadow-xl"
        style={{ background: fortune.rankBg, border: `2px solid ${fortune.rankAccent}44` }}
      >
        {fortune.kind === "normal"
          ? <NormalCard f={fortune} pose={pose} />
          : <EnmaCard f={fortune} pose={pose} />}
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
      setResult(pickFortune());
      setCardKey((k) => k + 1);
      setLoading(false);
    }, 1100);
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center px-4 py-10 gap-6"
      style={{ background: "linear-gradient(170deg,#FFF7F0 0%,#F5EDD8 100%)" }}
    >
      <div className="w-full max-w-xs mx-auto flex flex-col items-center gap-6">
        <div className="text-center">
          <p className="text-xs tracking-[0.3em] text-stone-400 uppercase mb-1">Coffee Fortune</p>
          <h1
            className="text-3xl font-black tracking-tight"
            style={{ color: "#3A2510", fontFamily: "'Noto Serif JP',serif" }}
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
          className="btn-fortune w-full rounded-2xl py-4 px-8 text-base font-bold transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
          style={{
            background: "linear-gradient(135deg,#C94B3A,#D0845E)",
            color: "#FFF7F0",
            fontFamily: "'Noto Serif JP',serif",
            letterSpacing: "0.2em",
          }}
        >
          {loading ? "占い中…" : result ? "もう一度引く" : "おみくじを引く"}
        </button>

        {result && <FortuneCard fortune={result} cardKey={cardKey} />}

        <p className="text-xs text-stone-400/60 text-center pb-4">
          毎朝のコーヒータイムにお楽しみください
        </p>
      </div>
    </div>
  );
}
