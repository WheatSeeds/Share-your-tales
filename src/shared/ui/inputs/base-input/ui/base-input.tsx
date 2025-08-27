import React, { forwardRef, ReactElement, useState } from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";
import { SvgProps } from "react-native-svg";

import SvgInputCheck from "../../../../assets/icons/components/input-check";
import { PALETTE } from "../../../../assets/styles/palette";
import { getInputState } from "../../utils/get-input-state";
import { styles } from "./styles/styles";

export interface BaseInputProps extends Omit<TextInputProps, "style"> {
  label?: string;
  contentRight?: ReactElement<SvgProps>;
  successMessage?: string;
  errorMessage?: string;
  captionMessage?: string;
  isLoading?: boolean;
  isClearable?: boolean;
  hasErrorIcon?: boolean;
  hasError?: boolean;
  hasSuccess?: boolean;
}

export const BaseInput = forwardRef<TextInput, BaseInputProps>(
  (
    {
      label,
      value,
      onChangeText,
      contentRight,
      placeholder,
      editable = true,
      successMessage,
      errorMessage,
      captionMessage,
      isLoading,
      hasError,
      hasSuccess,
      ...props
    },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);

    const isError = Boolean(errorMessage) || hasError;
    const isSuccess = Boolean(successMessage) || hasSuccess;
    const captionText = errorMessage || successMessage || captionMessage;
    const hasCaption = Boolean(captionText);

    return (
      <View style={styles.root}>
        {label && <Text style={[styles.label]}>{label}</Text>}

        <View
          style={[
            styles.inputWrapper,
            {
              borderBottomColor: getInputState({
                isError,
                isSuccess,
                isFocused,
                isEditable: !editable,
              }),
            },
          ]}
        >
          <TextInput
            ref={ref}
            style={[
              styles.input,
              {
                color: getInputState({
                  isError,
                  isSuccess,
                  isFocused,
                  isEditable: !editable,
                }),
              },
            ]}
            value={value}
            editable={editable && !isLoading}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={PALETTE["light"].textTertiary}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />

          <View style={styles.contentRight}>
            {contentRight ? (
              React.cloneElement(contentRight, {
                fill: getInputState({
                  isError,
                  isSuccess,
                  isFocused,
                  isEditable: !editable,
                }),
              })
            ) : hasSuccess ? (
              <SvgInputCheck />
            ) : null}
          </View>
        </View>

        {hasCaption && (
          <Text style={[styles.caption, isError && styles.captionError]}>
            {captionText}
          </Text>
        )}
      </View>
    );
  },
);

BaseInput.displayName = "BaseInput";
