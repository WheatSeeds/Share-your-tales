import SvgLoaderLargeDark from "../../../assets/icons/components/loader-large-dark";
import SvgLoaderLargeLight from "../../../assets/icons/components/loader-large-light";
import SvgLoaderSmallDark from "../../../assets/icons/components/loader-small-dark";
import SvgLoaderSmallLight from "../../../assets/icons/components/loader-small-light";

type ButtonLoaderProps = {
  size: "small" | "medium" | "large";
  theme: "dark" | "light";
};

export const getLoaderComponent = ({ size, theme }: ButtonLoaderProps) => {
  if (size === "large") {
    return theme === "dark" ? SvgLoaderLargeDark : SvgLoaderLargeLight;
  } else {
    return theme === "dark" ? SvgLoaderSmallDark : SvgLoaderSmallLight;
  }
};
