import { updatePassword } from "@/api/auth";
import type { useMutationCallback } from "@/types";
import { useMutation } from "@tanstack/react-query";

export function useUpdatePassword(callback?:useMutationCallback){

    return useMutation({
        mutationFn:updatePassword,
        onSuccess:()=>{
            if(callback?.onSuccess) callback.onSuccess();
        },
        onError:(error)=>{
            if(callback?.onError) callback.onError(error);
        }        
    })
}