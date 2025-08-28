import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import { Image, Pressable, Text, View } from "react-native";

import SvgCloudArrowUp from "../../../../assets/icons/components/cloud-arrow-up";
import SvgLoaderLargeDark from "../../../../assets/icons/components/loader-large-dark";
import { uploadImage } from "../../../../utils/upload-image";
import { styles } from "./styles/styles";

type UploadPhotoProps = {
  onPhotoSelected?: (uri: string) => void;
  imageUri?: string;
};

const InputImage = ({
  onPhotoSelected,
  imageUri: initialUri,
}: UploadPhotoProps) => {
  const [imageUri, setImageUri] = useState(initialUri || "");
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    if (!result.canceled && result.assets[0].uri) {
      const localUri = result.assets[0].uri;
      try {
        setLoading(true);
        const response = await fetch(localUri);
        const blob = await response.blob();
        const fileName = localUri.split("/").pop() || "image.jpg";
        const file = new File([blob], fileName, { type: blob.type });

        const uploadedUrl = await uploadImage(file, "POSTS");

        setImageUri(uploadedUrl);
        onPhotoSelected?.(uploadedUrl);
      } catch (error) {
        console.error("Upload failed", error);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <Pressable onPress={pickImage} style={styles.root}>
      {loading ? (
        <SvgLoaderLargeDark />
      ) : imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.root} />
      ) : (
        <View style={styles.content}>
          <SvgCloudArrowUp />
          <Text style={styles.text}>Upload your photo here</Text>
        </View>
      )}
    </Pressable>
  );
};

export default InputImage;
