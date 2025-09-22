import { FieldNamesMarkedBoolean } from "react-hook-form";

import { useEditProfileMutation } from "../api/edit-profile.generated";
import { FormValues } from "./profile-schema";

export const useProfileSubmit = (
  dirtyFields: FieldNamesMarkedBoolean<FormValues>,
) => {
  const [editProfileMutation, { loading }] = useEditProfileMutation();

  const onSubmit = async (data: FormValues) => {
    try {
      const input: Partial<FormValues> = {};

      (Object.keys(dirtyFields) as (keyof FormValues)[]).forEach((key) => {
        if (dirtyFields[key]) {
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-expect-error
          input[key] = data[key];
        }
      });

      const response = await editProfileMutation({
        variables: {
          input: {
            ...input,
            email: data.email,
          },
        },
      });
      console.log(response);
    } catch (error) {
      console.log(error);
    }
  };

  return { onSubmit, isLoading: loading };
};
