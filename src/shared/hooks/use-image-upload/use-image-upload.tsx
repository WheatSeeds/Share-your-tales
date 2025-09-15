import * as ImagePicker from "expo-image-picker";
import { useState } from "react";

import { uploadImage } from "../../utils/upload-image";

type UploadTarget = "POSTS" | "AVATARS";

export const useImageUpload = (target: UploadTarget) => {
  const [loading, setLoading] = useState(false);
  const [uri, setUri] = useState<string | null>(null);

  const pickAndUpload = async (
    options: ImagePicker.ImagePickerOptions = {},
    onUploaded?: (url: string) => void,
  ) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      ...options,
    });

    if (!result.canceled && result.assets[0].uri) {
      const localUri = result.assets[0].uri;
      try {
        setLoading(true);

        const response = await fetch(localUri);
        const blob = await response.blob();
        const fileName = localUri.split("/").pop() || "image.jpg";
        const file = new File([blob], fileName, { type: blob.type });

        const uploadedUrl = await uploadImage(file, target);

        setUri(uploadedUrl);
        onUploaded?.(uploadedUrl);
      } catch (error) {
        console.error("Upload failed", error);
      } finally {
        setLoading(false);
      }
    }
  };

  return { uri, loading, pickAndUpload, setUri };
};
