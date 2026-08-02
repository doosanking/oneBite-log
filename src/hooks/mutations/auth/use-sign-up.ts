import { SignUp } from "@/api/auth";
import type { useMutationCallback } from "@/types";
import { useMutation } from "@tanstack/react-query";

export function useSignUp(callbacks?:useMutationCallback){

    return useMutation({
        mutationFn:SignUp,
        onError:(error)=>{
            if(callbacks?.onError) callbacks.onError(error);
        }
    });
}