import { useNavigation } from "@react-navigation/native";
import React, { useEffect } from "react";
import { Text, View } from "react-native";

import { useTheme } from "../../../shared/hooks/use-theme/use-theme";
import TextButton from "../../../shared/ui/buttons/text-button/ui/text-button";
import { DatePickerInput } from "../../../shared/ui/inputs/date-input/ui/date-input";
import { InputDefaultField } from "../../../shared/ui/inputs/input-default/ui/input-default-field";
import { RadioField } from "../../../shared/ui/radio/radio-field/ui/radio-field";
import Header from "../../../widgets/header/ui/header";
import KeyboardWrapper from "../../../widgets/keyboard-wrapper/ui/keyboard-wrapper";
import { ImageCropField } from "../image-crop/ui/image-crop-field";
import { useProfileForm } from "../model/use-profile-form";
import { useProfileSubmit } from "../model/use-profile-submit";
import { getStyles } from "./styles/get-styles";

const ProfileForm = () => {
  const {
    control,
    handleSubmit,
    formState: { dirtyFields },
  } = useProfileForm();
  const { onSubmit } = useProfileSubmit(dirtyFields);
  const { theme } = useTheme();
  const { root, fields, fieldsTitle, submitBtn } = getStyles({
    theme,
  });
  const navigation = useNavigation();
  useEffect(() => {
    navigation.setOptions({
      header: () => (
        <Header variant="secondary" title="Profile">
          <TextButton
            style={submitBtn}
            text={"Done"}
            onPress={handleSubmit(onSubmit)}
          />
        </Header>
      ),
    });
  }, [navigation, handleSubmit, onSubmit, dirtyFields, submitBtn]);
  return (
    <KeyboardWrapper>
      <View style={root}>
        <ImageCropField size={"large"} name={"avatarUrl"} control={control} />
        <View style={fields}>
          <Text style={fieldsTitle}>Personal info</Text>
          <InputDefaultField
            name={"firstName"}
            label="First name"
            placeholder="Enter your first name"
            control={control}
          />
          <InputDefaultField
            name={"lastName"}
            label="Last name"
            placeholder={"Enter your last name"}
            control={control}
          />
          <Text style={fieldsTitle}>Gender</Text>
          <RadioField
            name={"gender"}
            options={[
              { label: "Male", value: "MALE" },
              { label: "Female", value: "FEMALE" },
            ]}
            control={control}
          />
          <Text style={fieldsTitle}>Date of birth</Text>
          <DatePickerInput
            name={"birthDate"}
            label="B-day"
            placeholder="Enter B-day"
            control={control}
          />

          <Text style={fieldsTitle}>Account info</Text>
          <InputDefaultField
            name={"email"}
            label="E-mail"
            placeholder={"Enter your email"}
            control={control}
          />
          <InputDefaultField
            name={"phone"}
            label="Phone"
            placeholder={"Enter your phone"}
            control={control}
            keyboardType="phone-pad"
          />
          <InputDefaultField
            name={"country"}
            label="Country"
            placeholder={"Enter your country"}
            control={control}
          />
        </View>
      </View>
    </KeyboardWrapper>
  );
};

export default ProfileForm;
