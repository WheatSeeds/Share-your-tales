import React from "react";
import { View } from "react-native";

import Button from "../../../../shared/ui/buttons/button/ui/button";
import { InputImageField } from "../../../../shared/ui/inputs/image-input/ui/image-input-field";
import { InputDefaultField } from "../../../../shared/ui/inputs/input-default/ui/input-default-field";
import KeyboardWrapper from "../../../../widgets/keyboard-wrapper/ui/keyboard-wrapper";
import { useCreatePostForm } from "../model/use-create-post-form";
import { useCreatePostSubmit } from "../model/use-create-post-submit";
import { styles } from "./styles/styles";

const CreatePostForm = () => {
  const { control, handleSubmit, formState } = useCreatePostForm();
  const { onSubmit, loading } = useCreatePostSubmit();
  return (
    <KeyboardWrapper>
      <View style={styles.root}>
        <View style={styles.fields}>
          <InputImageField name={"mediaUrl"} control={control} />
          <InputDefaultField
            name={"title"}
            label={"Title"}
            control={control}
            placeholder={"Enter title of post"}
          />
          <InputDefaultField
            name={"description"}
            label={"Description"}
            control={control}
            placeholder={"Enter your post"}
            isMultiline={true}
          />
        </View>
        <Button
          text={"Publish"}
          size={"large"}
          variant={"primary"}
          isDisable={!formState.isValid}
          onPress={handleSubmit(onSubmit)}
          isLoading={loading}
        />
      </View>
    </KeyboardWrapper>
  );
};

export default CreatePostForm;
