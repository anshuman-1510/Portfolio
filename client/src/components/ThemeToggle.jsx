import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext.jsx";
import Button from "./Button.jsx";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <Button aria-label="Toggle theme" title="Toggle theme" size="icon" variant="secondary" onClick={toggleTheme}>
      <Icon size={18} />
    </Button>
  );
}
