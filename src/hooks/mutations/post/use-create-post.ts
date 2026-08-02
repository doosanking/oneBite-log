import { createPost, createPostWithImages } from "@/api/post";
import { QUERY_KEY } from "@/lib/constans";
import type { useMutationCallback } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCraetPost(callbacks?:useMutationCallback){
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn:createPostWithImages,
        onSuccess:()=>{
            if(callbacks?.onSuccess) callbacks.onSuccess();
            //포스트 리스트 캐시 아예 초기화
            queryClient.resetQueries({
                queryKey:QUERY_KEY.post.list,
            });

        },
        onError:(error)=>{
            if(callbacks?.onError) callbacks.onError(error);
        }
    });
}