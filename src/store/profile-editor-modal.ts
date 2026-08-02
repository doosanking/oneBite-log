import {create} from "zustand";
import { devtools, combine } from "zustand/middleware";

const intialState = {
    isOpen :false,

}

const useProfileEditorModalStore = create(
    devtools(
        combine(intialState, (set)=>({
            actions:{
                open:()=>set({isOpen:true}),
                close:()=>set({isOpen:false})
            }
        })),
        {name:"profileEditorModalStore"}
    )

)


export const useOpenProfileEditorModal = () =>{
    const open = useProfileEditorModalStore((store) => store.actions.open)
    return open;
}

export const useProfileEditorModal = () =>{
    const stroe = useProfileEditorModalStore();
    return stroe;
}