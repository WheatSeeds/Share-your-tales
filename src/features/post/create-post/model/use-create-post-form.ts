import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { FormValues, schema } from "./create-post-schema";

export const useCreatePostForm = () => {
  return useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: {
      title: "",
      description: "",
      mediaUrl: "",
    },
  });
};
