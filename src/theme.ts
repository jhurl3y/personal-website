import { createTheme } from "@mui/material/styles";

// Keep Material UI's form controls in sync with the paper and ink in styles.css.
const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "class",
    cssVarPrefix: "james-hurley",
  },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: "#192e29" },
        background: { default: "#faf8f1", paper: "#faf8f1" },
        text: { primary: "#192e29", secondary: "#475651" },
      },
    },
    dark: {
      palette: {
        primary: { main: "#faf6e9" },
        background: { default: "#14241f", paper: "#14241f" },
        text: { primary: "#faf6e9", secondary: "#c6d1c9" },
      },
    },
  },
  typography: { fontFamily: "var(--font-body), system-ui, sans-serif" },
});
export default theme;
