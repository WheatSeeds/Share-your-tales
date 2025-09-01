import * as React from "react";
import type { SvgProps } from "react-native-svg";
import { ClipPath, Defs, G, Path, Rect, Svg } from "react-native-svg";
const SvgInputCheck = (props: SvgProps) => (
  <Svg width={20} height={21} fill="none" {...props}>
    <G clipPath="url(#clip0_19486_1470)">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.7045 3.15347C17.034 3.4045 17.0976 3.87509 16.8466 4.20457L8.84657 14.7046C8.71541 14.8767 8.51627 14.9838 8.30033 14.9983C8.08439 15.0129 7.87271 14.9334 7.71967 14.7804L3.21967 10.2804C2.92678 9.98748 2.92678 9.5126 3.21967 9.21971C3.51256 8.92682 3.98744 8.92682 4.28033 9.21971L8.17351 13.1129L15.6534 3.29551C15.9045 2.96603 16.3751 2.90243 16.7045 3.15347Z"
        fill="#B8DE64"
      />
    </G>
    <Defs>
      <ClipPath id="clip0_19486_1470">
        <Rect
          width={20}
          height={20}
          fill="white"
          transform="translate(0 0.5)"
        />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgInputCheck;
