import React from "react";
import { Modal, TouchableWithoutFeedback, View } from "react-native";

import { useTheme } from "../../../../hooks/use-theme/use-theme";
import {
  useToggle,
  UseToggleProps,
} from "../../../../hooks/use-toggle/use-toggle";
import { getStyles } from "./styles/get-styles";

type ModalProps = {
  children?: React.ReactNode | ((toggle: UseToggleProps) => React.ReactNode);
  trigger?: (toggle: UseToggleProps) => React.ReactElement;
  defaultOpened?: boolean;
};

export const UIModal = ({
  children,
  trigger,
  defaultOpened = false,
}: ModalProps) => {
  const toggle = useToggle(defaultOpened);
  const { theme } = useTheme();
  const { modalOverlay } = getStyles({ theme });
  return (
    <>
      {trigger?.(toggle)}
      <Modal
        visible={toggle.isEnabled}
        transparent={true}
        animationType="fade"
        onRequestClose={toggle.onDisableToggle}
      >
        <TouchableWithoutFeedback onPress={toggle.onDisableToggle}>
          <View style={modalOverlay}>
            <TouchableWithoutFeedback>
              {typeof children === "function" ? children(toggle) : children}
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
};
