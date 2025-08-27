import * as React from "react";
import type { SvgProps } from "react-native-svg";
import {
  Circle,
  ClipPath,
  Defs,
  G,
  LinearGradient,
  Path,
  Rect,
  Stop,
  Svg,
} from "react-native-svg";
const SvgLoaderLargeLight = (props: SvgProps) => (
  <Svg width={25} height={24} fill="none" {...props}>
    <Circle
      opacity={0.5}
      cx={12.5}
      cy={12}
      r={9}
      stroke="white"
      strokeWidth={2}
    />
    <Path
      d="M12.5 21C7.52944 21 3.5 16.9706 3.5 12"
      stroke="#618909"
      strokeWidth={2}
    />
  </Svg>
);
export default SvgLoaderLargeLight;
