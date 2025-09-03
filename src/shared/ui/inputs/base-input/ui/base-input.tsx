import React, { forwardRef, ReactElement, useState } from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";
import { SvgProps } from "react-native-svg";

import SvgInputCheck from "../../../../assets/icons/components/input-check";
import { useTheme } from "../../../../hooks/use-theme/use-theme";
import { getInputState } from "../../utils/get-input-state";
import { getStyles } from "./styles/get-styles";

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
  isMultiline?: boolean;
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
      isMultiline = false,
      ...props
    },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [inputHeight, setInputHeight] = useState<number | undefined>(
      undefined,
    );

    const isError = Boolean(errorMessage) || hasError;
    const isSuccess = Boolean(successMessage) || hasSuccess;
    const captionText = errorMessage || successMessage || captionMessage;
    const hasCaption = Boolean(captionText);

    const { theme } = useTheme();
    const {
      root,
      labelStyles,
      inputWrapper,
      input,
      contentRightStyles,
      caption,
      captionError,
    } = getStyles({ theme });
    const state = getInputState({
      isError,
      isSuccess,
      isFocused,
      isEditable: editable,
      theme,
    });

    return (
      <View style={root}>
        {label && <Text style={labelStyles}>{label}</Text>}

        <View
          style={[
            inputWrapper,
            {
              borderBottomColor: state,
            },
          ]}
        >
          <TextInput
            ref={ref}
            style={[
              input,
              {
                color: state,
                minHeight: isMultiline ? 40 : undefined,
                height: isMultiline ? inputHeight : undefined,
                textAlignVertical: isMultiline ? "top" : "center",
              },
            ]}
            value={value}
            editable={editable && !isLoading}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={theme.color.textTertiary}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            multiline={isMultiline}
            onContentSizeChange={(e) =>
              isMultiline && setInputHeight(e.nativeEvent.contentSize.height)
            }
            {...props}
          />

          <View style={contentRightStyles}>
            {contentRight ? (
              React.cloneElement(contentRight, {
                fill: state,
              })
            ) : hasSuccess ? (
              <SvgInputCheck />
            ) : null}
          </View>
        </View>

        {hasCaption && (
          <Text style={[caption, isError && captionError]}>{captionText}</Text>
        )}
      </View>
    );
  },
);
