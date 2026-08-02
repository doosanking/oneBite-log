import { requestPasswordResetEmail } from "@/api/auth";
import type { useMutationCallback } from "@/types";
import { useMutation } from "@tanstack/react-query";

export function useRequestPasswordResetEmail(callback?:useMutationCallback){

    return useMutation({
        mutationFn:requestPasswordResetEmail,
        onSuccess:()=>{
            if(callback?.onSuccess) callback.onSuccess();
        },
        onError:(error)=>{
            if(callback?.onError) callback.onError(error);
        }

    })
}