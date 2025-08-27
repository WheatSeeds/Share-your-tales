import * as React from "react";
import type { SvgProps } from "react-native-svg";
import { Circle, Path, Svg } from "react-native-svg";
const SvgLoaderSmallLight = (props: SvgProps) => (
  <Svg
    width={props.width ?? 21}
    height={props.height ?? 20}
    fill="none"
    {...props}
  >
    <Circle
      opacity={0.5}
      cx={10.5}
      cy={10}
      r={7.5}
      stroke="#9B9B9B"
      strokeWidth={2}
    />
    <Path
      d="M10.5 17.5C6.35786 17.5 3 14.1421 3 10"
      stroke="#618909"
      strokeWidth={2}
    />
  </Svg>
);

export default SvgLoaderSmallLight;
