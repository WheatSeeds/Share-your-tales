import { createStyles } from "./styles";

export const getStyles = () => {
  const { styles } = createStyles();

  return {
    root: styles.root,
    btn: styles.btn,
  };
};
