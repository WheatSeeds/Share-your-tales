import React from "react";
import {
  type FieldValues,
  useController,
  type UseControllerProps,
} from "react-hook-form";

import { Radio, RadioOption } from "../../ui/radio";

type RadioFieldProps = {
  options: RadioOption[];
};

export function RadioField<T extends FieldValues>({
  name,
  control,
  rules,
  defaultValue,
  options,
}: UseControllerProps<T> & RadioFieldProps) {
  const {
    field: { value, onChange },
  } = useController<T>({ name, control, rules, defaultValue });

  return <Radio value={value} onChange={onChange} options={options} />;
}
