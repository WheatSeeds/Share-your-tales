import { useFonts } from "expo-font";
import { Text, View } from "react-native";

export default function App() {
  const [fontsLoaded] = useFonts({
    Nokwy: require("./src/shared/assets/fonts/Nokwy.otf"),
    OutfitRegular: require("./src/shared/assets/fonts/Outfit-Regular.ttf"),
    OutfitMedium: require("./src/shared/assets/fonts/Outfit-Medium.ttf"),
    OutfitSemiBold: require("./src/shared/assets/fonts/Outfit-SemiBold.ttf"),
  });
  return <View></View>;
}
