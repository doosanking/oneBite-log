import { signInWithOnAuth } from "@/api/auth";
import type { useMutationCallback } from "@/types";
import { useMutation } from "@tanstack/react-query";

export function useSignInWithOAuth(callback?:useMutationCallback){

    return useMutation({
        mutationFn:signInWithOnAuth,
        onError:(error)=>{
            if(callback?.onError) callback.onError(error);
        }
    });
}