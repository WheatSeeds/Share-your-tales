import * as React from "react";
import type { SvgProps } from "react-native-svg";
import { ClipPath, Defs, G, Path, Rect, Svg } from "react-native-svg";
const SvgMoon = (props: SvgProps) => (
  <Svg width={24} height={24} {...props}>
    <G clipPath="url(#clip0_81_3753)">
      <Path
        d="M21.7519 15.0019C20.597 15.4839 19.3296 15.75 18 15.75C12.6152 15.75 8.25 11.3848 8.25 5.99999C8.25 4.67039 8.51614 3.40296 8.99806 2.24805C5.47566 3.71785 3 7.19481 3 11.25C3 16.6348 7.36522 21 12.75 21C16.8052 21 20.2821 18.5243 21.7519 15.0019Z"
        fill={props.fill || "#white"}
        stroke={props.fill || "#white"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_81_3753">
        <Rect width={24} height={24} fill={props.fill || "#white"} />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgMoon;
