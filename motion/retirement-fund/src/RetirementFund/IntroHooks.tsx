import { AbsoluteFill, interpolate } from "remotion";
import { inter } from "../theme";
import { TAX_HOOK, RETIREMENT_BUILD } from "../generated/timeline";
import { useBeat } from "./useBeat";

// Consistent entrance for every graphic in this build: scale 0.75->1 + fade,
// slight upward settle. Same recipe reused in every other beat component.
const IconLabel: React.FC<{ icon: string; label: string; enter: number }> = ({ icon, label, enter }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 14,
      transform: `scale(${interpolate(enter, [0, 1], [0.75, 1])}) translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
    }}
  >
    <div style={{ fontSize: 150, lineHeight: 1, filter: "drop-shadow(0 10px 26px rgba(0,0,0,0.5))" }}>{icon}</div>
    <div
      style={{
        fontFamily: inter,
        fontWeight: 800,
        fontSize: 36,
        color: "#FFFFFF",
        textShadow: "0 3px 14px rgba(0,0,0,0.65)",
        textAlign: "center",
        whiteSpace: "pre-line",
        lineHeight: 1.2,
        maxWidth: 260,
      }}
    >
      {label}
    </div>
  </div>
);

const TaxHook: React.FC = () => {
  const { visible, enter, exitOpacity } = useBeat(TAX_HOOK);
  if (!visible) return null;
  return (
    <div style={{ position: "absolute", left: 50, top: 130, opacity: enter * exitOpacity }}>
      <IconLabel icon="📉" label={"Pay Less\nTax"} enter={enter} />
    </div>
  );
};

const RetirementBuild: React.FC = () => {
  const { visible, enter, exitOpacity } = useBeat(RETIREMENT_BUILD);
  if (!visible) return null;
  return (
    <div style={{ position: "absolute", right: 50, top: 130, opacity: enter * exitOpacity }}>
      <IconLabel icon="🐷" label={"Build Your\nRetirement Fund"} enter={enter} />
    </div>
  );
};

export const IntroHooks: React.FC = () => (
  <AbsoluteFill>
    <TaxHook />
    <RetirementBuild />
  </AbsoluteFill>
);
