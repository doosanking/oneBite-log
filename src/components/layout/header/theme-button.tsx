import { Popover, PopoverTrigger } from "@/components/ui/popover";
import { useSetTheme } from "@/store/theme";
import type { theme } from "@/types";
import { PopoverClose, PopoverContent } from "@radix-ui/react-popover";
import { CheckIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

const THEMES: theme[] = ["system","dark","light"];
export default function ThemeButton(){

    const currentTheme = useTheme();
    const setTheme = useSetTheme();

    return(
        <Popover>
            <PopoverTrigger>
                <div className="hover:bg-muted cursor-pointer rounded-full p-2">
                    <SunIcon/>
                </div>
            </PopoverTrigger>
            <PopoverContent className="w-35 p-0">
                {THEMES.map((theme)=>(
                    <PopoverClose key={`theme-button-${theme}`} asChild>
                        <div onClick={()=>setTheme(theme)} className="hover:bg-muted cursor-pointer p-3">{theme}
                        </div>
                    </PopoverClose>
                ))}
            </PopoverContent>
        </Popover>

        
    )
}