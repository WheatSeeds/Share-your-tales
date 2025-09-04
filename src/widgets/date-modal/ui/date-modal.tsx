import React, { useState } from "react";
import { View } from "react-native";
import DatePicker from "react-native-date-picker";

import { useTheme } from "../../../shared/hooks/use-theme/use-theme";
import Button from "../../../shared/ui/buttons/button/ui/button";
import { getStyles } from "./styles/get-styles";

type DateModalProps = {
  onCancel: () => void;
  onConfirm: (props: Date) => void;
};

const DateModal = ({ onCancel, onConfirm }: DateModalProps) => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const { theme } = useTheme();
  const { root, nav, datePicker } = getStyles({ theme });
  return (
    <View style={root}>
      <DatePicker
        date={selectedDate}
        mode="date"
        locale="ru"
        onDateChange={setSelectedDate}
        title="Pick the date of your birth"
        style={datePicker}
        theme={theme.id === "light-theme" ? "light" : "dark"}
      />
      <View style={nav}>
        <Button
          size={"medium"}
          variant={"secondary"}
          text={"Confirm"}
          onPress={() => onConfirm(selectedDate)}
        />
        <Button
          size={"medium"}
          variant={"secondary"}
          text={"Cancel"}
          onPress={onCancel}
        />
      </View>
    </View>
  );
};

export default DateModal;
