import { togglePostLike } from "@/api/post";
import { QUERY_KEY } from "@/lib/constans";
import type { Post, useMutationCallback } from "@/types";
import { useMutation, useQueries, useQueryClient } from "@tanstack/react-query";

export default function useTogglePostLike(callbacks?:useMutationCallback){
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn:togglePostLike,   
        onMutate: async({postId}) =>{
            await queryClient.cancelQueries({
                queryKey:QUERY_KEY.post.byId(postId),
            });

            const prevPost = queryClient.getQueryData<Post>(
                QUERY_KEY.post.byId(postId)
            );
            queryClient.setQueryData<Post>(
                QUERY_KEY.post.byId(postId),
                (post)=>{
                    if(!post) throw new Error("erro");
                    return {
                        ...post,
                        isLiked: !post.isLiked,
                        like_count: post.isLiked ? post.like_count -1 : post.like_count +1
                    }
                }
            )
            return{
                prevPost,
            }
        },
        onSuccess:()=>{
            if(callbacks?.onSuccess) callbacks.onSuccess();
        },
        onError:(error, _,context)=>{
            if(context && context.prevPost){
                queryClient.setQueryData(
                    QUERY_KEY.post.byId(context.prevPost.id),
                    context.prevPost,
                )
            }
            if(callbacks?.onError) callbacks.onError(error);
            
        }
    })
}