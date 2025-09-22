import { createStyles } from "./styles";

export const getStyles = () => {
  const { styles } = createStyles();

  return {
    modalOverlay: styles.modalOverlay,
    modalInner: styles.modalInner,
    modalBase: styles.modalBase,
  };
};
