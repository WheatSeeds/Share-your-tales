import React from "react";

import SvgShare from "../../../../shared/assets/icons/components/share";
import { IconButton } from "../../../../shared/ui/buttons/icon-button/ui/icon-button";

const ShareButton = () => {
  return (
    <IconButton variant={"tertiary"} size={"extra_small"} icon={<SvgShare />} />
  );
};

export default ShareButton;
