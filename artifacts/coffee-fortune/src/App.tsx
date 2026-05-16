import { useState } from "react";
import "./index.css";

const fortunes = [
  {
    coffee: "エスプレッソ",
    emoji: "☕",
    personality: "情熱的なリーダー",
    fortune: "今日はあなたの強いエネルギーが周囲を引っ張ります。大切な決断は午前中に。直感を信じて、一歩踏み出す勇気が幸運を呼びます。",
    lucky: "赤",
    luckyItem: "手帳",
    color: "from-amber-900 to-stone-800",
    cardColor: "bg-amber-950/10 border-amber-800/30",
  },
  {
    coffee: "カフェラテ",
    emoji: "🥛",
    personality: "温かい調和人",
    fortune: "人間関係が今日のカギ。誰かとの会話から思いがけないヒントが生まれそうです。優しい言葉ひとつが、あなたの運命を動かします。",
    lucky: "クリーム",
    luckyItem: "スマートフォン",
    color: "from-amber-700 to-yellow-800",
    cardColor: "bg-amber-100/50 border-amber-300/50",
  },
  {
    coffee: "カプチーノ",
    emoji: "🫧",
    personality: "夢見るロマンチスト",
    fortune: "創造力が高まる一日です。アートや音楽など、感性を刺激することに時間を使うと吉。夕方に素敵な出会いの予感があります。",
    lucky: "白",
    luckyItem: "スケッチブック",
    color: "from-stone-600 to-amber-700",
    cardColor: "bg-stone-100/50 border-stone-300/50",
  },
  {
    coffee: "アイスコーヒー",
    emoji: "🧊",
    personality: "冷静な分析家",
    fortune: "論理的な思考が冴えわたります。複雑な問題も今日なら解決できます。夕方に届く連絡が、嬉しいニュースをもたらすでしょう。",
    lucky: "ネイビー",
    luckyItem: "ノートパソコン",
    color: "from-slate-700 to-stone-600",
    cardColor: "bg-slate-100/50 border-slate-300/50",
  },
  {
    coffee: "ドリップコーヒー",
    emoji: "💧",
    personality: "誠実な職人気質",
    fortune: "丁寧に積み上げてきた努力が実を結ぶ予感。焦らず自分のペースで進むことで、確かな成果が生まれます。夜の読書が運気アップに。",
    lucky: "茶色",
    luckyItem: "本",
    color: "from-amber-800 to-yellow-900",
    cardColor: "bg-yellow-50/50 border-yellow-300/50",
  },
  {
    coffee: "フラットホワイト",
    emoji: "🤍",
    personality: "洗練されたミニマリスト",
    fortune: "シンプルに物事を考えることが今日の鍵です。不要なものを手放すと、新しい可能性が見えてきます。好きなことに集中する時間を作って。",
    lucky: "オフホワイト",
    luckyItem: "観葉植物",
    color: "from-stone-500 to-amber-600",
    cardColor: "bg-stone-50/60 border-stone-200/60",
  },
  {
    coffee: "マキアート",
    emoji: "✨",
    personality: "個性派クリエイター",
    fortune: "あなたの個性が輝く日。いつもと違う選択をすることで、思わぬ幸運が舞い込みます。自分らしさを前面に出したとき、最高の結果が生まれます。",
    lucky: "ゴールド",
    luckyItem: "アクセサリー",
    color: "from-yellow-700 to-amber-800",
    cardColor: "bg-yellow-50/50 border-yellow-400/40",
  },
  {
    coffee: "モカ",
    emoji: "🍫",
    personality: "甘い夢想家",
    fortune: "楽しいことへのアンテナが今日は絶好調。好きな人や趣味と向き合う時間が、心を豊かにしてくれます。チョコレートを食べると更なる幸運が！",
    lucky: "チョコレートブラウン",
    luckyItem: "お菓子",
    color: "from-amber-900 to-yellow-800",
    cardColor: "bg-amber-50/50 border-amber-400/40",
  },
  {
    coffee: "コールドブリュー",
    emoji: "🌙",
    personality: "深みのある哲学者",
    fortune: "じっくり時間をかけることで本質が見えてきます。焦りは禁物。深夜に浮かぶアイデアを大切にして。長期的な計画が今日から動き出します。",
    lucky: "インディゴ",
    luckyItem: "日記",
    color: "from-indigo-900 to-stone-800",
    cardColor: "bg-indigo-50/30 border-indigo-300/40",
  },
  {
    coffee: "アフォガート",
    emoji: "🍨",
    personality: "遊び心あふれる冒険家",
    fortune: "予想外の組み合わせが最高の結果を生む日。常識を超えたアイデアを試してみましょう。夕方に訪れるサプライズがあなたの一日をしめくくります。",
    lucky: "オレンジ",
    luckyItem: "サングラス",
    color: "from-orange-800 to-amber-900",
    cardColor: "bg-orange-50/50 border-orange-300/40",
  },
];

type Fortune = (typeof fortunes)[0];

function CoffeeCup({ spinning }: { spinning: boolean }) {
  return (
    <div className="relative flex flex-col items-center">
      <div className="flex gap-3 mb-1 h-6">
        <div className={`w-1 h-5 rounded-full bg-amber-700/40 origin-bottom ${spinning ? "spinning" : "steam-1"}`} />
        <div className={`w-1 h-6 rounded-full bg-amber-700/40 origin-bottom ${spinning ? "spinning" : "steam-2"}`} />
        <div className={`w-1 h-5 rounded-full bg-amber-700/40 origin-bottom ${spinning ? "spinning" : "steam-3"}`} />
      </div>
      <div className="relative">
        <div className={`text-7xl transition-transform duration-300 ${spinning ? "spinning" : ""}`}>☕</div>
      </div>
    </div>
  );
}

function ResultCard({ fortune }: { fortune: Fortune }) {
  return (
    <div className="fade-in-up w-full max-w-sm mx-auto">
      <div className={`rounded-2xl border-2 p-6 ${fortune.cardColor} backdrop-blur-sm`}>
        <div className="text-center mb-4">
          <div className="text-5xl mb-2">{fortune.emoji}</div>
          <div className="text-xs font-medium tracking-widest text-muted-foreground uppercase mb-1">本日のコーヒー</div>
          <h2 className="text-2xl font-bold text-foreground">{fortune.coffee}</h2>
          <div className="mt-1 inline-block px-3 py-0.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
            {fortune.personality}
          </div>
        </div>

        <div className="border-t border-border/50 pt-4 mb-4">
          <p className="text-sm leading-relaxed text-foreground/80 text-center">{fortune.fortune}</p>
        </div>

        <div className="flex gap-3">
          <div className="flex-1 rounded-xl bg-background/60 p-3 text-center">
            <div className="text-xs text-muted-foreground mb-1">ラッキーカラー</div>
            <div className="text-sm font-semibold text-foreground">{fortune.lucky}</div>
          </div>
          <div className="flex-1 rounded-xl bg-background/60 p-3 text-center">
            <div className="text-xs text-muted-foreground mb-1">ラッキーアイテム</div>
            <div className="text-sm font-semibold text-foreground">{fortune.luckyItem}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [result, setResult] = useState<Fortune | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [key, setKey] = useState(0);

  function drawFortune() {
    if (spinning) return;
    setSpinning(true);
    setResult(null);

    setTimeout(() => {
      const pick = fortunes[Math.floor(Math.random() * fortunes.length)];
      setResult(pick);
      setKey((k) => k + 1);
      setSpinning(false);
    }, 1200);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start px-4 py-10 bg-background">
      <div className="w-full max-w-sm mx-auto flex flex-col items-center gap-6">
        <div className="text-center">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase mb-2">Coffee Fortune</p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">コーヒー占い</h1>
          <p className="mt-2 text-sm text-muted-foreground">今日のあなたにぴったりの<br />コーヒーと運勢をお届けします</p>
        </div>

        <div className="mt-2">
          <CoffeeCup spinning={spinning} />
        </div>

        <button
          onClick={drawFortune}
          disabled={spinning}
          className="btn-fortune w-full max-w-xs rounded-2xl bg-primary text-primary-foreground py-4 px-8 text-base font-semibold tracking-wide transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
        >
          {spinning ? "占い中…" : result ? "もう一度占う" : "今日の運勢を占う"}
        </button>

        {result && (
          <div key={key} className="w-full">
            <ResultCard fortune={result} />
          </div>
        )}

        <p className="text-xs text-muted-foreground/60 pb-4 text-center">
          毎朝のコーヒータイムに<br />ぜひお楽しみください ☕
        </p>
      </div>
    </div>
  );
}
