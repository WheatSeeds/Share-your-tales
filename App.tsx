import { ApolloProvider } from "@apollo/client";
import { useFonts } from "expo-font";
import React from "react";

import { client } from "./src/app/apollo-provider";
import { AppNavigator } from "./src/shared/lib/routing/app-navigator";
import { ThemeProvider } from "./src/shared/lib/theme/theme-context";

export default function App() {
  const [fontsLoaded] = useFonts({
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    Nokwy: require("./src/shared/assets/fonts/Nokwy.otf"),
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    OutfitRegular: require("./src/shared/assets/fonts/Outfit-Regular.ttf"),
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    OutfitMedium: require("./src/shared/assets/fonts/Outfit-Medium.ttf"),
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    OutfitSemiBold: require("./src/shared/assets/fonts/Outfit-SemiBold.ttf"),
  });
  return (
    <ApolloProvider client={client}>
      <ThemeProvider>
        <AppNavigator />
      </ThemeProvider>
    </ApolloProvider>
  );
}
