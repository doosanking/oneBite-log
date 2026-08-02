import { updateProfile } from "@/api/profile";
import { QUERY_KEY } from "@/lib/constans";
import type {ProfileEntity, useMutationCallback } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateProfile(callbacks?:useMutationCallback){

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn:updateProfile,        
        onSuccess:(updateProfile)=>{
            if(callbacks?.onSuccess) callbacks.onSuccess();
            queryClient.setQueryData<ProfileEntity>(
                QUERY_KEY.profile.byId(updateProfile.id),
                 updateProfile,
            );
        },
        onError:(error)=>{
            if(callbacks?.onError) callbacks.onError(error);            
        }

    });
}