import React from "react";
import { StyleSheet } from "react-native";

export type WithChildren = {
  children?: React.ReactNode;
};

export interface ColorTheme {
  bgPrimary: string;
  bgSecondary: string;
  bgTertiary: string;
  bgOverlay: string;

  borderDefault: string;
  borderAccent: string;
  borderDisabled: string;
  borderPositive: string;
  borderNegative: string;
  borderUnderline: string;

  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  textContrast: string;
  textOnColor: string;
  textAccent: string;
  textPositive: string;
  textNegative: string;
  textDisabled: string;

  iconPrimary: string;
  iconSecondary: string;
  iconTertiary: string;
  iconContrast: string;
  iconOnColor: string;
  iconAccent: string;
  iconPositive: string;
  iconNegative: string;
  iconDisabled: string;
  iconInitial: string;

  controlPrimaryInitial: string;
  controlPrimaryLoading: string;
  controlPrimaryPressed: string;
  controlPrimaryDisabled: string;
  controlNegativeUniversal: string;
  controlSecondaryInitial: string;
  controlSecondaryPressed: string;
  controlSecondaryDisabled: string;
  controlTextButtonInitial: string;
  controlTextButtonAccentInitial: string;
  controlTextButtonAccentPressed: string;
  controlTextButtonAccentDisabled: string;
}

export interface Theme {
  id: string;
  color: ColorTheme;
}

export interface ProvidedValue {
  theme: Theme;
  toggleTheme: () => void;
}

export interface CommonAppThemeType {
  theme: Theme;
}

export type StyleFunction<
  T extends StyleSheet.NamedStyles<T> | StyleSheet.NamedStyles<any>,
  THEME = Theme,
> = (theme: THEME) => T;
