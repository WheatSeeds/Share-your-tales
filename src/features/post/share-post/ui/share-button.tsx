import React from "react";

import SvgShare from "../../../../shared/assets/icons/components/share";
import { IconButton } from "../../../../shared/ui/buttons/icon-button/ui/icon-button";
import { onShare } from "../lib/on-share";

type ShareButtonProps = {
  postId: string;
};

const ShareButton = ({ postId }: ShareButtonProps) => {
  return (
    <IconButton
      variant={"tertiary"}
      size={"extra_small"}
      icon={<SvgShare />}
      onPress={() => onShare(postId)}
    />
  );
};

export default ShareButton;
