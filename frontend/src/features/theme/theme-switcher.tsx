import { ToggleButton, ToggleButtonGroup } from "@heroui/react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useAppTheme } from "./theme-provider";

const OPTIONS = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
] as const;

export function ThemeSwitcher() {
  const { theme, setTheme } = useAppTheme();

  return (
    <section className="flex flex-col items-start gap-2">
      <h2 className="font-bold">Appearance</h2>

      <ToggleButtonGroup
        aria-label="Theme"
        selectionMode="single"
        disallowEmptySelection
        selectedKeys={[theme]}
        onSelectionChange={(keys) => {
          const [key] = keys;
          if (typeof key === "string") setTheme(key);
        }}
      >
        {OPTIONS.map((option, index) => (
          <ToggleButton key={option.id} id={option.id}>
            {index > 0 && <ToggleButtonGroup.Separator />}
            <option.icon />
            {option.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </section>
  );
}
