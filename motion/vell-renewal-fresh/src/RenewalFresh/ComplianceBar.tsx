import React from "react";
import { COLOR, W, inter } from "../theme";

// Insurance content — persistent every frame per compose-director regulatory rule
export const ComplianceBar: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        top: 1808,
        left: 0,
        width: W,
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingLeft: 24,
        paddingRight: 24,
        boxSizing: "border-box",
      }}
    >
      <span
        style={{
          fontFamily: inter,
          fontSize: 11,
          fontWeight: 400,
          color: COLOR.inkSoft,
          textAlign: "center",
          opacity: 0.7,
        }}
      >
        Pacific Life Insurance Co. · For informational purposes only · Not financial advice
      </span>
    </div>
  );
};
