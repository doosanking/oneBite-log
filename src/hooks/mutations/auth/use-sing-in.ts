import { signInwithPassword } from "@/api/auth";
import type { useMutationCallback } from "@/types";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export function useSignInWithPassword(callbacks?:useMutationCallback){
    return useMutation({
        mutationFn:signInwithPassword,
        onError:(error)=>{
            if(callbacks?.onError) callbacks.onError(error);
        },        
    })
}