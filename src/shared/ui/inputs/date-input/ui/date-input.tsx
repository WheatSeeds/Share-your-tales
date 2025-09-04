import { format } from "date-fns";
import {
  FieldValues,
  useController,
  UseControllerProps,
} from "react-hook-form";

import DateModal from "../../../../../widgets/date-modal/ui/date-modal";
import { UIModal } from "../../../modals/modal/ui/modal";
import { InputDefaultField } from "../../input-default/ui/input-default-field";

type DatePickerInputProps = { label?: string; placeholder?: string };

export function DatePickerInput<T extends FieldValues>({
  name,
  control,
  rules,
  defaultValue,
  label,
  placeholder,
}: UseControllerProps<T> & DatePickerInputProps) {
  const {
    field: { onChange },
  } = useController<T>({
    name,
    control,
    rules,
    defaultValue,
  });

  return (
    <UIModal
      trigger={({ onEnableToggle }) => (
        <InputDefaultField
          name={name}
          control={control}
          rules={rules}
          defaultValue={defaultValue}
          label={label}
          placeholder={placeholder}
          onPress={onEnableToggle}
        />
      )}
    >
      {({ onDisableToggle }) => (
        <DateModal
          onCancel={onDisableToggle}
          onConfirm={(date: Date) => {
            const formattedDate = format(date, "yyyy-MM-dd");
            onChange(formattedDate);
            onDisableToggle();
          }}
        />
      )}
    </UIModal>
  );
}
