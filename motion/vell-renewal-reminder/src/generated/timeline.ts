// Designed overlay timeline for the renewal reminder (hand-authored).
// Frames @ 30fps. Anchored to spoken-word beats in the clean transcript:
//   f194 renewal · f233 "30" · f313 July · f418 1.5M · f498 $8,400
//   f583 breakdown · f710 Renewing · f811 lapses · f990 rate · f1071 WhatsApp
//   f1135 QR · f1150 below · f1337 care
export const DURATION_IN_FRAMES = 1498; // 44.93s clean source + 5s outro
export const OUTRO_FROM = 1348;         // frame where card fades, outro content begins

export type Tone = "normal" | "good" | "bad" | "accent";
export type Row = { zh: string; en: string; value?: string; unit?: string; tone?: Tone };
export type Cluster = {
  id: string;
  start: number;
  end: number;
  title: { zh: string; en: string };
  rows: Row[];
  warn?: boolean; // warning styling (Why-renew section)
};

export const INTRO_OUT = 86; // title band leaves; chapter nav fades in

export const CHAPTERS = [
  { zh: "續期日期", en: "RENEWAL", at: 90 },
  { zh: "你的保障", en: "COVERAGE", at: 405 },
  { zh: "準時續保", en: "ON TIME", at: 705 },
  { zh: "聯絡我", en: "CONTACT", at: 1050 },
] as const;

export const CLUSTERS: Cluster[] = [
  {
    id: "renewal",
    start: 150,
    end: 400,
    title: { zh: "續期日期", en: "RENEWAL DATE" },
    rows: [
      { zh: "到期日", en: "DUE DATE", value: "28 JUL", tone: "accent" },
      { zh: "尚餘", en: "DAYS LEFT", value: "30", unit: "天", tone: "bad" },
    ],
  },
  {
    id: "coverage",
    start: 405,
    end: 700,
    title: { zh: "你的保障", en: "YOUR COVERAGE" },
    rows: [
      { zh: "保額", en: "SUM INSURED", value: "HK$1.5M", tone: "good" },
      { zh: "年繳保費", en: "ANNUAL PREMIUM", value: "HK$8,400", tone: "normal" },
    ],
  },
  {
    id: "why",
    start: 705,
    end: 1075,
    title: { zh: "若保單斷保", en: "IF YOUR POLICY LAPSES" },
    warn: true,
    rows: [
      { zh: "需重新核保", en: "RE-UNDERWRITING", tone: "bad" },
      { zh: "影響保障", en: "AFFECTS COVERAGE", tone: "bad" },
      { zh: "影響保費", en: "AFFECTS YOUR RATE", tone: "bad" },
    ],
  },
];

export const QR_FROM = 1080; // WhatsApp/QR card occupies info zone to the end
