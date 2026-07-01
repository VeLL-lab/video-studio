import "./index.css";
import { Composition } from "remotion";
import { WhatsAppCanto } from "./WhatsAppCanto";
import { FPS, TOTAL_FRAMES } from "./generated/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WhatsAppCanto"
        component={WhatsAppCanto}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
