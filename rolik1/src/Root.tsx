import {Composition} from "remotion";
import {Reel} from "./Reel";

// 54.91 с озвучки = 1648 кадров при 30 fps
export const Root = () => (
  <Composition id="Reel" component={Reel} width={1080} height={1920} fps={30} durationInFrames={1648} />
);
