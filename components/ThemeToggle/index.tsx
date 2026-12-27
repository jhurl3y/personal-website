import { useColorScheme } from "@mui/material/styles";
import LightModeOutlined from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined";

export default function ThemeToggle() {
  const { colorScheme, setMode } = useColorScheme();
  const dark = colorScheme === "dark";
  return (
    <button
      className="icon-btn"
      type="button"
      disabled={!colorScheme}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setMode(dark ? "light" : "dark")}
    >
      {dark ? <LightModeOutlined /> : <DarkModeOutlined />}
    </button>
  );
}
