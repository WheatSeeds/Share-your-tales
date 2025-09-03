import * as React from "react";
import type { SvgProps } from "react-native-svg";
import { ClipPath, Defs, G, Path, Rect, Svg } from "react-native-svg";
const SvgPlus = (props: SvgProps) => (
  <Svg width={24} height={24} {...props}>
    <G clipPath="url(#clip0_19576_6128)">
      <Path
        d="M12 3V21M21 12L3 12"
        stroke={props.fill || "white"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_19576_6128">
        <Rect width={24} height={24} fill={props.fill || "white"} />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgPlus;
