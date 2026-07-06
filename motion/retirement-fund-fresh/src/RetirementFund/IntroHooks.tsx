import { AbsoluteFill, spring, useVideoConfig } from "remotion";
import { inter } from "../theme";
import { TAX_HOOK, RETIREMENT_BUILD } from "../generated/timeline";
import { useBeat } from "./useBeat";

// Dual-benefit hook: two chips slide in from opposite edges (fade+slide,
// opposing directions) instead of the identical scale+fade every other
// beat in this build used to share.
const IconLabel: React.FC<{ icon: string; label: string; enter: number; direction: -1 | 1 }> = ({
  icon,
  label,
  enter,
  direction,
}) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 14,
      opacity: enter,
      transform: `translateX(${(1 - enter) * 220 * direction}px)`,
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
  const { visible, age, exitOpacity } = useBeat(TAX_HOOK);
  const { fps } = useVideoConfig();
  if (!visible) return null;
  const enter = spring({ frame: age, fps, config: { damping: 16, stiffness: 180 } });
  return (
    <div style={{ position: "absolute", left: 50, top: 130, opacity: exitOpacity }}>
      <IconLabel icon="📉" label={"Pay Less\nTax"} enter={enter} direction={-1} />
    </div>
  );
};

const RetirementBuild: React.FC = () => {
  const { visible, age, exitOpacity } = useBeat(RETIREMENT_BUILD);
  const { fps } = useVideoConfig();
  if (!visible) return null;
  const enter = spring({ frame: age, fps, config: { damping: 16, stiffness: 180 } });
  return (
    <div style={{ position: "absolute", right: 50, top: 130, opacity: exitOpacity }}>
      <IconLabel icon="🐷" label={"Build Your\nRetirement Fund"} enter={enter} direction={1} />
    </div>
  );
};

export const IntroHooks: React.FC = () => (
  <AbsoluteFill>
    <TaxHook />
    <RetirementBuild />
  </AbsoluteFill>
);
