import { interpolate, useCurrentFrame } from "remotion";
import { APPLE, COLOR, W, inter } from "../theme";
import { CLUSTERS, BEATS, CURRENCIES } from "../generated/timeline";
import { BillIcon, BarIcon, CoinIcon, CrossIcon } from "./icons";

const REALVSFAKE = CLUSTERS.find((c) => c.id === "realvsfake")!;
const CURRENCIES_CLUSTER = CLUSTERS.find((c) => c.id === "currencies")!;

function revealAt(frame: number, at: number, dur = 18) {
  return interpolate(frame, [at, at + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: APPLE });
}

// Workflow mode — SpeakerCard has shrunk to the bottom-right pip (x=740-1040,
// y=1120-1651). Everything here stays above y=1080 to clear that footprint entirely,
// which also keeps clear of the caption zone (bottom=90). This is the richest visual
// moment in the clip per the Visual Opportunity Analysis: the FAKE/REAL split reveal,
// followed by the all-fiat-is-fake currency sweep. Cards enlarged (from an initial pass
// that left ~500px of dead cream space between the cards and the pip — caught in the
// QA stills pass) to fill more of the available zone; currencies/ALL FAKE also moved up
// into the same band the split cards use, since the two clusters never coexist
// (currencies starts exactly as realvsfake's exit fade completes).
export const CompareSection: React.FC = () => {
  const frame = useCurrentFrame();

  const realvsfakeActive = frame >= REALVSFAKE.start && frame < REALVSFAKE.end;
  const realvsfakeExit = interpolate(frame, [REALVSFAKE.end - 20, REALVSFAKE.end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fakeReveal = revealAt(frame, BEATS.fakeReveal);
  const realReveal = revealAt(frame, BEATS.realReveal);
  const goldReveal = revealAt(frame, BEATS.goldReveal, 14);

  const currenciesActive = frame >= CURRENCIES_CLUSTER.start && frame < CURRENCIES_CLUSTER.end;
  const currenciesExit = interpolate(frame, [CURRENCIES_CLUSTER.end - 16, CURRENCIES_CLUSTER.end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const allFakeReveal = revealAt(frame, BEATS.allFake, 14);
  const shake =
    allFakeReveal > 0 && allFakeReveal < 1
      ? Math.sin(frame * 3) * (1 - allFakeReveal) * 4
      : 0;

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 0, top: 140, width: W, textAlign: "center" }}>
        <span style={{ fontFamily: inter, fontSize: 16, fontWeight: 700, letterSpacing: 4, color: COLOR.terracotta, textTransform: "uppercase" }}>
          Real vs Fake
        </span>
      </div>

      {realvsfakeActive && (
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 230,
            width: 960,
            height: 830,
            opacity: realvsfakeExit,
            display: "flex",
            gap: 24,
          }}
        >
          {/* FAKE panel */}
          <div
            style={{
              flex: 1,
              opacity: fakeReveal,
              transform: `translateY(${(1 - fakeReveal) * 24}px) scale(${0.92 + fakeReveal * 0.08})`,
              background: "rgba(13,17,23,0.86)",
              borderRadius: 28,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 26,
              boxShadow: "0 8px 32px rgba(0,0,0,0.32)",
            }}
          >
            <BillIcon size={100} color={COLOR.bad} />
            <span style={{ fontFamily: inter, fontSize: 52, fontWeight: 800, color: COLOR.bad, letterSpacing: 2 }}>FAKE</span>
            <span style={{ fontFamily: inter, fontSize: 20, fontWeight: 600, color: "rgba(255,255,255,0.55)", letterSpacing: 1 }}>
              PAPER MONEY
            </span>
          </div>

          {/* REAL panel */}
          <div
            style={{
              flex: 1,
              opacity: realReveal,
              transform: `translateY(${(1 - realReveal) * 24}px) scale(${0.92 + realReveal * 0.08})`,
              background: "rgba(13,17,23,0.86)",
              borderRadius: 28,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 26,
              boxShadow: "0 8px 32px rgba(0,0,0,0.32)",
              position: "relative",
            }}
          >
            <CoinIcon size={100} color={COLOR.terracotta} />
            <span style={{ fontFamily: inter, fontSize: 52, fontWeight: 800, color: COLOR.terracotta, letterSpacing: 2 }}>REAL</span>
            <span style={{ fontFamily: inter, fontSize: 20, fontWeight: 600, color: "rgba(255,255,255,0.55)", letterSpacing: 1 }}>
              SILVER & GOLD
            </span>
            <div
              style={{
                position: "absolute",
                top: 28,
                right: 28,
                opacity: goldReveal,
                transform: `scale(${0.7 + goldReveal * 0.3})`,
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(196,113,74,0.22)",
                borderRadius: 22,
                padding: "10px 18px",
              }}
            >
              <BarIcon size={24} color={COLOR.terracotta} />
              <span style={{ fontFamily: inter, fontSize: 16, fontWeight: 700, color: COLOR.terracotta, letterSpacing: 1 }}>+GOLD</span>
            </div>
          </div>
        </div>
      )}

      {currenciesActive && (
        <>
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 320,
              width: 960,
              opacity: currenciesExit,
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 22,
              transform: `translateX(${shake}px)`,
            }}
          >
            {CURRENCIES.map((cur) => {
              const reveal = revealAt(frame, cur.at, 14);
              return (
                <div
                  key={cur.label}
                  style={{
                    opacity: reveal,
                    transform: `translateY(${(1 - reveal) * 20}px)`,
                    position: "relative",
                    background: COLOR.card,
                    borderRadius: 22,
                    padding: "40px 34px",
                    minWidth: 200,
                    textAlign: "center",
                    boxShadow: "0 8px 24px rgba(60,45,30,0.14)",
                  }}
                >
                  <span style={{ fontFamily: inter, fontSize: 30, fontWeight: 700, color: COLOR.ink, letterSpacing: 1 }}>
                    {cur.label}
                  </span>
                  {allFakeReveal > 0 && (
                    <>
                      <div
                        style={{
                          position: "absolute",
                          left: "8%",
                          top: "50%",
                          width: `${allFakeReveal * 84}%`,
                          height: 4,
                          background: COLOR.bad,
                          transform: "translateY(-50%)",
                        }}
                      />
                      <div style={{ position: "absolute", top: -16, right: -16, opacity: allFakeReveal }}>
                        <CrossIcon size={32} color={COLOR.bad} />
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {allFakeReveal > 0.3 && (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 620,
                width: W,
                textAlign: "center",
                opacity: interpolate(allFakeReveal, [0.3, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                transform: `scale(${0.9 + Math.min(1, allFakeReveal) * 0.1})`,
              }}
            >
              <span style={{ fontFamily: inter, fontSize: 64, fontWeight: 800, color: COLOR.bad, letterSpacing: 3 }}>
                ALL FAKE
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
};
