import { useTheme } from "next-themes";
import { Sun, Moon, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAccent, type Accent } from "@/hooks/use-accent";

const accents: { id: Accent; name: string; color: string }[] = [
  { id: "grape", name: "Grape", color: "bg-violet-500" },
  { id: "emerald", name: "Emerald", color: "bg-emerald-500" },
  { id: "sky", name: "Sky", color: "bg-sky-500" },
  { id: "rose", name: "Rose", color: "bg-rose-500" },
  { id: "amber", name: "Amber", color: "bg-amber-500" },
];

export default function ThemeControls() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { accent, setAccent } = useAccent();

  return (
    <div className="flex items-center gap-2">
      <Button
        size="icon"
        variant="ghost"
        aria-label={(resolvedTheme ?? theme) === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        onClick={() => setTheme((resolvedTheme ?? theme) === "dark" ? "light" : "dark")}
      >
        {(resolvedTheme ?? theme) === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="icon" variant="ghost" aria-label="Choose theme color">
            <Palette className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuLabel>Accent color</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {accents.map((a) => (
            <DropdownMenuItem key={a.id} onClick={() => setAccent(a.id)}>
              <span className={`mr-2 inline-block size-3 rounded-full ${a.color}`} />
              <span className="flex-1">{a.name}</span>
              {accent === a.id && <span className="text-xs text-muted-foreground">Active</span>}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
