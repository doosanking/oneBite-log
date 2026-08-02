import { updatePost } from "@/api/post";
import { QUERY_KEY } from "@/lib/constans";
import type { Post, useMutationCallback } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdatePost(callbacks?:useMutationCallback){
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn:updatePost,
        onSuccess:(updatePost)=>{
            if(callbacks?.onSuccess) callbacks.onSuccess();
            queryClient.setQueryData<Post>(QUERY_KEY.post.byId(updatePost.id),
            (prevPost)=>{
                if(!prevPost)throw new Error('찾을 수 없습니다.');
                return {...prevPost, ...updatePost};
            })
        },
        onError:(error)=>{
            if(callbacks?.onError) callbacks.onError(error);
        }
    });
}