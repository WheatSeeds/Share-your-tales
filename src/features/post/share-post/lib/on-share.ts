import { Share } from "react-native";

export const onShare = async (postId: string) => {
  try {
    const url = `https://myapp.com/post/${postId}`;
    await Share.share({
      message: `Copy link: ${url}`,
    });
  } catch (error) {
    console.error(error);
  }
};
