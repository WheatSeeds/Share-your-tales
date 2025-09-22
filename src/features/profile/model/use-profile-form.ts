import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { GenderType } from "../../../shared/api/types";
import { useGetMeQuery } from "../api/get-me.generated";
import { FormValues, schema } from "./profile-schema";

export const useProfileForm = () => {
  const { data } = useGetMeQuery();

  const userData = data?.userMe;

  return useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      email: userData?.email || "",
      firstName: userData?.firstName || "",
      lastName: userData?.lastName || "",
      avatarUrl: userData?.avatarUrl || "",
      gender: userData?.gender as GenderType.Male | GenderType.Female,
      birthDate: userData?.birthDate || "",
      country: userData?.country || "",
      phone: userData?.phone || "",
    },
  });
};
