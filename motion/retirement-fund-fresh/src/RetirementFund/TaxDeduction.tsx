import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR, inter, tc, CONTENT_TOP } from "../theme";
import { CONTRIB_DEDUCT, TAX_COUNTUP } from "../generated/timeline";

const R = 90;
const CIRC = 2 * Math.PI * R;

// One evolving card instead of two separate bar-chart/count-up cards: a
// circular gauge fills for "the more you contribute, the more you can
// deduct," then morphs (crossfade) into the HK$60,000 count-up right as
// "up to HK$60,000" lands — a connected sequence, not two static beats.
export const TaxDeductionGraphics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const START = CONTRIB_DEDUCT.start;
  const END = TAX_COUNTUP.end;
  // 8-frame exit (not 20) — this card and MoneyRedirectGraphics share the
  // same position; MONEY_REDIRECT enters at 498, only 18 frames after this
  // END (480), so a longer fade left both cards visibly overlapping.
  const EXIT = 8;
  if (frame < START || frame > END + EXIT) return null;

  const age = frame - START;
  const enter = spring({ frame: age, fps, config: { damping: 16, stiffness: 200 } });
  const exitOpacity = interpolate(frame, [END, END + EXIT], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const crossfadeStart = TAX_COUNTUP.start - START;
  const crossfade = interpolate(age, [crossfadeStart, crossfadeStart + 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const gaugeProgress = interpolate(age, [0, crossfadeStart], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const countAge = Math.max(0, age - crossfadeStart);
  const count = Math.round(interpolate(countAge, [0, 45], [0, 60000], { extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 40,
          right: 40,
          top: CONTENT_TOP,
          background: "#FFFFFF",
          borderRadius: 28,
          padding: "36px 30px",
          boxShadow: `0 20px 50px ${COLOR.shadow}`,
          opacity: enter * exitOpacity,
          textAlign: "center",
          height: 340,
        }}
      >
        {/* Phase A: circular gauge, fades out as the count-up fades in */}
        <div style={{ position: "absolute", left: 30, right: 30, top: 36, opacity: 1 - crossfade }}>
          <div
            style={{
              fontFamily: inter,
              fontWeight: 700,
              fontSize: 16,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              color: COLOR.inkSoft,
              marginBottom: 20,
            }}
          >
            Contribute → Deduct
          </div>
          <svg width={220} height={220} style={{ margin: "0 auto", display: "block" }}>
            <circle cx={110} cy={110} r={R} fill="none" stroke={COLOR.line} strokeWidth={16} />
            <circle
              cx={110}
              cy={110}
              r={R}
              fill="none"
              stroke={COLOR.blue}
              strokeWidth={16}
              strokeLinecap="round"
              strokeDasharray={CIRC}
              strokeDashoffset={CIRC * (1 - gaugeProgress)}
              transform="rotate(-90 110 110)"
            />
            <text
              x={110}
              y={122}
              textAnchor="middle"
              fontFamily={inter}
              fontWeight={800}
              fontSize={38}
              fill={COLOR.ink}
            >
              {Math.round(gaugeProgress * 100)}%
            </text>
          </svg>
        </div>

        {/* Phase B: count-up, crossfades in over the gauge, same footprint */}
        <div style={{ position: "absolute", left: 30, right: 30, top: 36, opacity: crossfade }}>
          <div
            style={{
              fontFamily: inter,
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: COLOR.terracotta,
            }}
          >
            Tax Deduction Cap
          </div>
          <div style={{ fontFamily: tc, fontWeight: 800, fontSize: 120, color: COLOR.ink, lineHeight: 1.1 }}>
            HK${count.toLocaleString()}
          </div>
          <div style={{ fontFamily: inter, fontWeight: 600, fontSize: 24, color: COLOR.inkSoft }}>per year</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
