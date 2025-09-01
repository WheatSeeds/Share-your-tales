import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../shared/assets/styles/palette";
import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography";

export const styles = StyleSheet.create({
  root: {
    width: "100%",
    backgroundColor: "white",
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingBottom: 28,
  },
  fields: {
    gap: 16,
  },
  header: { width: 343, gap: 4, marginBottom: 40, paddingTop: 180 },
  title: {
    alignSelf: "flex-start",
    ...TYPOGRAPHY.Title3_Semibold_32,
    color: PALETTE["light"].textPositive,
  },
  subtitle: {
    alignSelf: "flex-start",
    ...TYPOGRAPHY.Body5_Regular_16,
    color: PALETTE["light"].textPrimary,
  },
  buttons: {
    flexDirection: "column",
    alignItems: "center",
    gap: 20,
    marginTop: "auto",
  },
  textLink: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  text: {
    ...TYPOGRAPHY.Body5_Regular_16,
  },
});
