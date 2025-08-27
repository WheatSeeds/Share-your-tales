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
const SvgLoaderSmallDark = (props: SvgProps) => (
  <Svg width={21} height={20} fill="none" {...props}>
    <Circle
      opacity={0.5}
      cx={10.5}
      cy={10}
      r={7.5}
      stroke="white"
      strokeWidth={2}
    />
    <Path
      d="M10.5 17.5C6.35786 17.5 3 14.1421 3 10"
      stroke="#B8DE64"
      strokeWidth={2}
    />
  </Svg>
);
export default SvgLoaderSmallDark;
