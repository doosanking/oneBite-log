import type { theme } from '@/types';
import {create} from 'zustand';
import { combine, devtools, persist } from 'zustand/middleware'; 
type State = {
    theme:theme
}

const initalState = {
    theme:"light",
}
const useThemeStore = create(
    devtools(
        persist(
        combine(
                initalState, (set)=>({
                action:{
                    setTheme:(theme:theme)=>{
                        const htmlTag = document.documentElement;
                        htmlTag.classList.remove("dark","light");
                        if(theme === "system"){
                            const isDarkTheme = window.matchMedia("(prefers-color-scheme)").matches;
                            htmlTag.classList.add(isDarkTheme?"dark":"light");
                        }else{
                            htmlTag.classList.add(theme);
                        }               
                        set({theme})
                    }
                }
        })),
        {
            name:"ThemeStore",
            partialize:(store) =>({
                theme:store.theme
            })
        },
        ),
        {name:"ThemeStore"}))

export const useTheme = ()=>{
    const theme = useThemeStore((store)=>store.theme);
    return theme;
}        

export const useSetTheme =()=>{
    const setTheme = useThemeStore((store)=>store.action.setTheme);
    return setTheme;
}