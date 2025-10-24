import { proxy } from "valtio";

const ThemeStore = proxy({
    palette: {
      primary: {
        main: "#04cf66s",
      },
      secondary: {
        main: "#7fd105",
      },
    },
    typography: {
      fontFamily: "Roboto, Arial, sans-serif",
    },
  });

export default ThemeStore;