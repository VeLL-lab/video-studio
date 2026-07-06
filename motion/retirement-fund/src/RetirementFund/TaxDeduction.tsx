import { AbsoluteFill, interpolate } from "remotion";
import { COLOR, inter, tc } from "../theme";
import { CONTRIB_DEDUCT, TAX_COUNTUP } from "../generated/timeline";
import { useBeat } from "./useBeat";

const Bar: React.FC<{ label: string; height: number; color: string }> = ({ label, height, color }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
    <div
      style={{
        width: 100,
        height,
        borderRadius: 14,
        background: color,
        boxShadow: `0 12px 32px ${COLOR.shadow}`,
      }}
    />
    <div style={{ fontFamily: inter, fontWeight: 700, fontSize: 28, color: "#FFFFFF", textShadow: "0 2px 10px rgba(0,0,0,0.65)" }}>
      {label}
    </div>
  </div>
);

const ContribDeduct: React.FC = () => {
  const { visible, enter, exitOpacity } = useBeat(CONTRIB_DEDUCT);
  if (!visible) return null;
  const h = interpolate(enter, [0, 1], [10, 240]);
  const scale = interpolate(enter, [0, 1], [0.75, 1]);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 130,
        display: "flex",
        justifyContent: "center",
        gap: 70,
        alignItems: "flex-end",
        opacity: exitOpacity,
        transform: `scale(${scale})`,
      }}
    >
      <Bar label="Contribute" height={h} color={COLOR.blue} />
      <div style={{ fontSize: 56, color: "#FFFFFF", marginBottom: 40 }}>→</div>
      <Bar label="Deduct" height={h} color={COLOR.good} />
    </div>
  );
};

const TaxCountUp: React.FC = () => {
  const { visible, age, exitOpacity, enter } = useBeat(TAX_COUNTUP);
  if (!visible) return null;
  const target = 60000;
  const count = Math.round(interpolate(age, [0, 45], [0, target], { extrapolateRight: "clamp" }));
  const scale = interpolate(enter, [0, 1], [0.75, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 430,
        textAlign: "center",
        opacity: exitOpacity,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          fontFamily: inter,
          fontWeight: 700,
          fontSize: 26,
          letterSpacing: 5,
          textTransform: "uppercase",
          color: COLOR.terracotta,
          textShadow: "0 2px 10px rgba(0,0,0,0.65)",
        }}
      >
        Tax Deduction Cap
      </div>
      <div
        style={{
          fontFamily: tc,
          fontWeight: 800,
          fontSize: 160,
          color: "#FFFFFF",
          textShadow: "0 8px 36px rgba(0,0,0,0.6)",
          lineHeight: 1.1,
        }}
      >
        HK${count.toLocaleString()}
      </div>
      <div style={{ fontFamily: inter, fontWeight: 600, fontSize: 32, color: "#FFFFFF", opacity: 0.9 }}>
        per year
      </div>
    </div>
  );
};

export const TaxDeductionGraphics: React.FC = () => (
  <AbsoluteFill>
    <ContribDeduct />
    <TaxCountUp />
  </AbsoluteFill>
);
